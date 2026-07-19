//import { lazy } from "react";
import MyNavbar from "./components/MyNavbar";
import { useSelector, useDispatch } from "react-redux";
import { clearAlert } from "./store/Slices/alertSlice";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import Landing from "./pages/Landing";
import Products from "./pages/Products";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";

// const Landing = lazy(() => import("./pages/Landing"));
// const ProductDetails = lazy(() => import("./pages/ProductDetails"));
// const Cart = lazy(() => import("./pages/Cart"));
// const Products = lazy(() => import("./pages/Products"));

import MyAlert from "./components/MyAlert";
import ConfirmModal from "./components/ConfirmModal";
import {
  clearCart,
  removeFromCart,
  syncUserCart,
} from "./store/Slices/cartSlice";
import { logout } from "./store/Slices/authSlice";

import "./App.css";
import { useEffect } from "react";
import NotFound from "./pages/NotFound";

function WithNavbarLayout() {
  return (
    <>
      <MyNavbar />
      <Outlet />
    </>
  );
}

function ProtectedRoute() {
  const { isAuthenticated } = useSelector((state) => state.auth);
  return isAuthenticated ? <Outlet /> : <Navigate to="/signin" replace />;
}

function App() {
  const dispatch = useDispatch();
  const { alertMessage, alertType, actionType, payload } = useSelector(
    (state) => state.alert,
  );
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-bs-theme",
      isDarkMode ? "dark" : "light",
    );
  }, [isDarkMode]);

  const handleConfirmAction = () => {
    if (actionType === "logout") {
      dispatch(logout());
      dispatch(syncUserCart());
    }
    if (actionType === "clearCart") {
      dispatch(clearCart());
    }
    if (actionType === "removeItem") {
      dispatch(removeFromCart(payload));
    }
  };

  return (
    <BrowserRouter basename="/My_Merchify">
      <MyAlert
        show={!!alertMessage}
        type={alertType}
        message={alertMessage}
        onClose={() => dispatch(clearAlert())}
        onConfirm={handleConfirmAction}
      />
      <ConfirmModal />
      <Routes>
        <Route element={<WithNavbarLayout />}>
          <Route path="/" element={<Landing />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/products" element={<Products />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/cart" element={<Cart />} />
          <Route path="/products/:id" element={<ProductDetails />} />
        </Route>

        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "react-bootstrap";
import { showConfirm } from "../store/Slices/alertSlice";
import cart from "../assets/cart-64.png";
import Sun from "react-bootstrap-icons/dist/icons/sun-fill";
import Moon from "react-bootstrap-icons/dist/icons/moon-fill";
import { Form } from "react-bootstrap";
import { toggleTheme } from "../store/Slices/themeSlice";
import { useState } from "react";
import { List, X } from "react-bootstrap-icons";

const CartIcon = ({
  currentUserCart,
  totalItemsCount,
  className = "",
  setIsOpen,
}) => (
  <Nav.Link
    as={Link}
    to="/cart"
    data-cartitemscount={currentUserCart.length}
    data-totalitemscount={totalItemsCount}
    className={`${currentUserCart.length <= 0 ? "cart-icon" : "has-items cart-icon"} custom-link ${className}`}
    onClick={() => setIsOpen(false)}
  >
    <img className="cart-img img-fluid" src={cart} alt="Cart" />
  </Nav.Link>
);

function MyNavbar() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const [isOpen, setIsOpen] = useState(false);

  let currentUser = null;
  let currentUserCart = [];
  let totalItemsCount = 0;

  if (isAuthenticated) {
    try {
      const storedUser = localStorage.getItem("currentUser");
      currentUser = storedUser ? JSON.parse(storedUser) : null;

      if (currentUser?.id) {
        const currentUserCartName = `cartItems_${currentUser.id}`;
        currentUserCart =
          JSON.parse(localStorage.getItem(currentUserCartName)) || [];
        totalItemsCount = currentUserCart.reduce(
          (prev, next) => prev + (next.quantity || 0),
          0,
        );
      }
    } catch (error) {
      console.error("Error reading data from localStorage", error);
    }
  }

  return (
    <Navbar expand="md" className="navbar sticky-top py-1" expanded={isOpen}>
      <Container className="d-flex justify-content-between align-items-center">
        <Navbar.Brand
          as={Link}
          to="/"
          className="d-flex align-items-center"
          onClick={() => setIsOpen(false)}
        >
          <img className="logo" src={logo} alt="Logo" />
        </Navbar.Brand>

        <div className="mobile-view d-flex d-md-none align-items-center">
          {isAuthenticated && (
            <CartIcon
              currentUserCart={currentUserCart}
              totalItemsCount={totalItemsCount}
              setIsOpen={setIsOpen}
            />
          )}
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            onClick={() => setIsOpen(!isOpen)}
            className="border-0 bg-transparent p-0"
          >
            {isOpen ? (
              <X size={28} className="close-icon" />
            ) : (
              <List size={28} className="menu" />
            )}
          </Navbar.Toggle>
        </div>

        <Navbar.Collapse id="basic-navbar-nav">
          <div className="collapced-nav d-flex flex-column flex-md-row justify-content-md-between align-items-start align-items-md-center w-100 gap-3 mt-3 mt-md-0 mb-1">
            {isAuthenticated && currentUser && (
              <p className="user mb-0 mt-2 mt-md-0">
                Welcome <span>{currentUser.name}</span>!
              </p>
            )}

            {isAuthenticated ? (
              <Nav className="flex-column flex-md-row align-items-start align-items-md-center gap-3 w-100 justify-content-end">
                <div className="theme d-flex align-items-center justify-content-between gap-2 p-2 p-md-3 theme-toggle-container">
                  <Sun
                    className={isDarkMode ? "text-muted" : "text-warning"}
                    size={20}
                  />
                  <Form.Check
                    type="switch"
                    id="theme-custom-switch"
                    checked={isDarkMode}
                    onChange={() => dispatch(toggleTheme())}
                    className="theme"
                  />
                  <Moon
                    className={isDarkMode ? "text-primary" : "text-muted"}
                    size={18}
                  />
                </div>

                <div className="d-none d-md-block">
                  <CartIcon
                    currentUserCart={currentUserCart}
                    totalItemsCount={totalItemsCount}
                    setIsOpen={setIsOpen}
                    className="px-0 px-md-3"
                  />
                </div>

                <Button
                  variant="danger"
                  className="fw-bold px-3 w-100 fit-content-md text-center"
                  onClick={() => {
                    setIsOpen(false);
                    dispatch(
                      showConfirm({
                        message: "Are you sure you want to log out?",
                        type: "confirm",
                        actionType: "LOGOUT_USER",
                        payload: { name: currentUser?.name || "User" },
                      }),
                    );
                  }}
                >
                  Logout
                </Button>
              </Nav>
            ) : (
              <Nav className="sign flex-column flex-md-row align-items-stretch align-items-md-center gap-3 justify-content-end ms-auto w-100 w-md-auto">
                <Nav.Link
                  as={Link}
                  to="/signin"
                  className="custom-link px-0 px-md-3 text-start text-md-center"
                  onClick={() => setIsOpen(false)}
                >
                  LogIn
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/signup"
                  className="btn-custom-accent text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Start for free
                </Nav.Link>
              </Nav>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;

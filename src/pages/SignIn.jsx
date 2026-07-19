import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  authStart,
  loginSuccess,
  loginFailure,
  clearErrors,
} from "../store/Slices/authSlice";
import MyInput from "../components/MyInput";
import merchify from "../assets/my-merchify.png";
import { triggerAlert } from "../store/Slices/alertSlice";
import { Alert } from "react-bootstrap";
import { syncUserCart } from "../store/Slices/cartSlice";

function SignIn() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loginError, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearErrors());
    return () => dispatch(clearErrors());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(authStart());

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const matchedUser = storedUsers.find(
      (u) => u.email === formData.email && u.password === formData.password,
    );

    if (matchedUser) {
      const userData = {
        id: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
      };
      dispatch(loginSuccess(userData));
      dispatch(syncUserCart());
      dispatch(
        triggerAlert({
          message: `Welcome back ${userData.name}`,
          type: "info",
        }),
      );
      navigate("/products");
    } else {
      dispatch(loginFailure("Email or password isn't correct!"));
      dispatch(
        triggerAlert({
          message: "Email or password isn't correct!",
          type: "error",
        }),
      );
    }
  };

  return (
    <Container className="sign-page d-flex align-items-center justify-content-center">
      <div className="sign-form d-flex w-100 p-4 rounded shadow-sm">
        <img className="sign-img" src={merchify} alt="Merchify" />

        <h2 className="mb-3 text-center">Sign In</h2>
        <p className="text-center mb-4">Welcome back to your store!</p>

        {loginError && (
          <Alert variant="danger" className="text-center">
            {loginError}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <MyInput
            type="email"
            name="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <MyInput
            type="password"
            name="password"
            placeholder="P@$$w0rd"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Form.Group
            className="mb-4 d-flex justify-content-between align-items-center"
            controlId="formBasicCheckbox"
          >
            <Form.Check
              type="checkbox"
              label="Remember me"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              style={{ color: "var(--text-main)" }}
            />
            <Link
              to="/forgot-password"
              style={{
                color: "var(--brand-secondary)",
                fontSize: "0.9rem",
                textDecoration: "none",
              }}
            >
              Forget Password?
            </Link>
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="w-100 btn-custom-accent py-2 fw-bold"
          >
            {loading ? "Loading..." : "LogIn"}
          </Button>

          <div
            className="text-center mt-4"
            style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}
          >
            Don't have an account?{" "}
            <Link className="custom-link" to="/signup">
              SignUp
            </Link>
          </div>
        </Form>
      </div>
    </Container>
  );
}

export default SignIn;

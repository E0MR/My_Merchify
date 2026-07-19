import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  authStart,
  registerSuccess,
  registerFailure,
  clearErrors,
} from "../store/Slices/authSlice";
import MyInput from "../components/MyInput";
import merchify from "../assets/my-merchify.png";
import { triggerAlert } from "../store/Slices/alertSlice";
import { syncUserCart } from "../store/Slices/cartSlice";
import Alert from "react-bootstrap/Alert";

function SignUp() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { registerError, loading } = useSelector((state) => state.auth);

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

    if (formData.password !== formData.confirmPassword) {
      dispatch(registerFailure("Passwords do not match!"));
      dispatch(
        triggerAlert({
          message: "Passwords do not match!",
          type: "error",
        }),
      );
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const isEmailExists = storedUsers.some((u) => u.email === formData.email);
    if (isEmailExists) {
      dispatch(registerFailure("This email is already exists!"));
      dispatch(
        triggerAlert({
          message: "This email is already exists!",
          type: "error",
        }),
      );
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      password: formData.password,
    };

    storedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(storedUsers));

    const currentUserData = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };
    dispatch(registerSuccess(currentUserData));
    dispatch(syncUserCart());

    dispatch(
      triggerAlert({
        message: `Welcome back ${newUser.name}`,
        type: "info",
      }),
    );

    navigate("/products");
  };

  return (
    <Container className="sign-page d-flex align-items-center justify-content-center">
      <div className="sign-form d-flex w-100 p-4 rounded shadow-sm">
        <img className="sign-img" src={merchify} alt="Merchify" />

        <h2 className="mb-3 text-center">Sign Up</h2>
        <p className="text-center mb-4">Welcome to your store!</p>

        {registerError && (
          <Alert variant="danger" className="py-2 text-center">
            {registerError}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <MyInput
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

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

          <MyInput
            type="password"
            name="confirmPassword"
            placeholder="Confirm P@$$w0rd"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <Button
            variant="primary"
            type="submit"
            className="w-100 btn-custom-accent py-2 fw-bold"
            disabled={loading}
          >
            {loading ? "Loading..." : "Submit"}
          </Button>

          <div
            className="text-center mt-4"
            style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}
          >
            Have an account?{" "}
            <Link className="custom-link" to="/signin">
              SignIn
            </Link>
          </div>
        </Form>
      </div>
    </Container>
  );
}

export default SignUp;

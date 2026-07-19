import { Link } from "react-router-dom";

import { Container, Row, Col, Button } from "react-bootstrap";

import logo from "../assets/logo.png";
import cart from "../assets/cart-64.png";
import shopping from "../assets/shopping.svg";

function Landing() {
  return (
    <Container className="landing-page d-flex align-items-center justify-content-center pb-3">
      <Row className="align-items-center w-100 gy-5">
        <Col xs={12} md={6} className="text-center text-md-start">
          <img className="merchify img-fluid mb-4" src={logo} alt="Logo" />

          <h1 className="mb-3 display-3 fw-black">MyMerchify</h1>

          <p className="mb-4 lead">
            Welcome back to your store! Build, manage, and scale your
            merchandise effortlessly.
          </p>

          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-md-start">
            <Button
              as={Link}
              to="/products"
              size="lg"
              className="btn-custom-accent px-4 fw-bold"
            >
              Shop now!
            </Button>
            <Button
              as={Link}
              to="/cart"
              size="lg"
              variant="outline-secondary"
              className="cart px-4"
            >
              Cart
              <img className="img-fluid" src={cart} alt="" />
            </Button>
          </div>
        </Col>

        <Col xs={12} md={6} className="text-center">
          <img
            className="img-fluid"
            src={shopping}
            alt="Shopping Illustration"
          />
        </Col>
      </Row>
    </Container>
  );
}

export default Landing;

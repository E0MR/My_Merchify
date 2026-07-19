import { useNavigate } from "react-router-dom";

import { Container, Button } from "react-bootstrap";

function NotFound() {
  const navigate = useNavigate();

  return (
    <Container className="not-found d-flex flex-column align-items-center justify-content-center text-center">
      <h1 className="display-1 fw-bold text-danger">404</h1>

      <h2 className="mb-3 fw-semibold">Page Not Found</h2>

      <p className="text-muted mb-4">
        Oops! The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>

      <Button
        variant="info"
        size="lg"
        onClick={() => navigate("/")}
        className="px-5 shadow-sm"
      >
        Back to Home
      </Button>
    </Container>
  );
}

export default NotFound;

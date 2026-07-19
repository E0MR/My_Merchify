import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams, useNavigate, Link } from "react-router-dom";

import { useDispatch } from "react-redux";
import { addToCart } from "../store/Slices/cartSlice";
import { triggerAlert } from "../store/Slices/alertSlice";

import { Container, Row, Col, Button, Spinner, Badge } from "react-bootstrap";

import cartIcon from "../assets/cart-64.png";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mainImage, setMainImage] = useState("");

  const dispatch = useDispatch();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    api
      .get(`/${id}`)
      .then((res) => {
        setProduct(res.data);
        setMainImage(res.data.thumbnail);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError("Failed to load product details!");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Container className="product-details text-center my-5 py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading details...</p>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="product-details text-center my-5 text-danger">
        <h4>{error || "Product not found!"}</h4>
        <Button as={Link} to="/products" className="btn-custom-accent mt-3">
          Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <Container className="product-details my-4">
      <Button
        variant="link"
        onClick={() => navigate(-1)}
        className="link mb-4 text-decoration-none p-0"
      >
        ← Back to Products
      </Button>

      <Row className="gy-4">
        <Col xs={12} md={6}>
          <div className="img-container text-center p-3 rounded mb-3">
            <img
              src={mainImage}
              alt={product.title}
              className="img-fluid h-100"
            />
          </div>
          <div className="product-images d-flex gap-2 overflow-auto py-2">
            {product.images?.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="preview"
                className="rounded border"
                style={{
                  "--thumbnail-opacity": mainImage === img ? "1" : "0.6",
                }}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </Col>

        <Col
          xs={12}
          md={6}
          className="details d-flex flex-column justify-content-between"
        >
          <div>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <Badge bg="secondary" className="text-uppercase px-3 py-2">
                {product.category}
              </Badge>
              <span className="small text-warning fw-bold">
                ★ {product.rating} / 5
              </span>
            </div>

            <h1 className="mb-3 fw-bold display-6">{product.title}</h1>
            <p className="text-muted mb-2 small">
              Brand:{" "}
              <span className="text-dark fw-semibold">
                {product.brand || "N/A"}
              </span>
            </p>

            <hr />

            <h3 className="text-success fw-bold my-3">${product.price}</h3>

            <p className="lead fs-6 mb-4">{product.description}</p>

            <div className="mb-4">
              <span
                className={`fw-bold small ${product.stock > 0 ? "text-success" : "text-danger"}`}
              >
                {product.stock > 0
                  ? `● In Stock (${product.stock} units available)`
                  : "● Out of Stock"}
              </span>
            </div>
          </div>

          <div className="d-flex gap-3 mt-4">
            <Button
              onClick={() => {
                dispatch(addToCart(product));
                dispatch(
                  triggerAlert({
                    message: `Item {id: ${product.id}} added to cart.`,
                    type: "success",
                    actionType: "ADD_TO_CART",
                    payload: { productId: product.id },
                  }),
                );
              }}
              className="btn-custom-accent py-3 px-5 flex-grow-1 fw-bold d-inline-flex align-items-center justify-content-center gap-2"
            >
              <span>Add To Cart</span>
              <img src={cartIcon} alt="cart" />
            </Button>

            <Button
              variant="outline-secondary"
              className="px-4"
              onClick={() =>
                dispatch(
                  triggerAlert({
                    message: "Comming soon ...",
                    type: "info",
                  }),
                )
              }
            >
              ❤ Wishlist
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ProductDetails;

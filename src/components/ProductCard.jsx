import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import cart from "../assets/cart-64.png";

import { useDispatch } from "react-redux";
import { addToCart } from "../store/Slices/cartSlice";
import { triggerAlert } from "../store/Slices/alertSlice";

function ProductCard({ products }) {
  const dispatch = useDispatch();

  return (
    <Row className="gy-4">
      {products.map((product) => (
        <Col xs={12} sm={6} md={4} lg={3} key={product.id}>
          <Card
            className="h-100 shadow-sm"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--bg-border)",
              color: "var(--text-main)",
            }}
          >
            <div
              style={{
                height: "200px",
                overflow: "hidden",
                backgroundColor: "#f1f1f1",
              }}
            >
              <Card.Img
                variant="top"
                src={product.thumbnail}
                alt={product.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
            <Card.Body className="d-flex flex-column justify-content-between">
              <div>
                <Card.Title className="fs-6 fw-bold text-truncate">
                  {product.title}
                </Card.Title>
                <Card.Text
                  className="small text-muted text-truncate-2"
                  style={{
                    color: "var(--text-muted)",
                    height: "40px",
                    overflow: "hidden",
                  }}
                >
                  {product.description}
                </Card.Text>
              </div>

              <div className="mt-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="fw-bold fs-5 text-success">
                    ${product.price}
                  </span>
                  <span className="small text-warning">★ {product.rating}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <Button
                    as={Link}
                    to={`/products/${product.id}`}
                    className="add-cart btn-custom-accent px-4"
                  >
                    Details
                  </Button>
                  <Button
                    variant="outline-secondary"
                    className="add-cart"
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
                  >
                    <img
                      className="img-fluid"
                      src={cart}
                      alt="Cart"
                      style={{ width: "20px" }}
                    />
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default ProductCard;

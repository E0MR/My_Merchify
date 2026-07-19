import { Link, useNavigate } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  decreaseCart,
  updateCartQuantity,
} from "../store/Slices/cartSlice";
import { showConfirm, triggerAlert } from "../store/Slices/alertSlice";

import { Container, Row, Col, Table, Form, Button } from "react-bootstrap";

function Cart() {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalSubtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <Container className="text-center my-5 py-5">
        <h3 className="text-muted mb-4">Your Cart is Currently Empty</h3>
        <Button
          as={Link}
          to="/products"
          className="btn-custom-accent px-4 py-2"
        >
          Start Shopping Now
        </Button>
      </Container>
    );
  }

  return (
    <Container className="cart-page my-5">
      <Button
        variant="link"
        onClick={() => navigate("/products")}
        className="mb-4 text-decoration-none p-0"
      >
        ← Continue Shopping
      </Button>

      <h2 className="mb-5 fw-bold text-center">Shopping Cart</h2>

      <Row className="gy-4">
        <Col xs={12} lg={8}>
          <div className="table-responsive">
            <Table className="align-middle">
              <thead>
                <tr className="text-muted">
                  <th>Product</th>
                  <th>Price</th>
                  <th className="text-center">Quantity</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="rounded border"
                        />
                        <span className="fw-semibold text-truncate d-block">
                          {item.title}
                        </span>
                      </div>
                    </td>
                    <td>${item.price}</td>
                    <td>
                      <div className="d-flex justify-content-center align-items-center gap-2">
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          disabled={item.quantity <= 1}
                          onClick={() => dispatch(decreaseCart(item))}
                        >
                          -
                        </Button>
                        <Form.Control
                          type="number"
                          value={item.quantity}
                          min="1"
                          className="text-center"
                          onChange={(e) => {
                            dispatch(
                              updateCartQuantity({
                                id: item.id,
                                quantity: e.target.value,
                              }),
                            );
                          }}
                        />
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => dispatch(addToCart(item))}
                        >
                          +
                        </Button>
                      </div>
                    </td>
                    <td className="fw-bold text-success">
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td>
                      <Button
                        variant="link"
                        className="text-danger p-0"
                        onClick={() =>
                          dispatch(
                            showConfirm({
                              message: `Are you sure you want to remove this item {id: ${item.id}} from your cart?`,
                              type: "confirm",
                              actionType: "REMOVE_ITEM",
                              payload: { id: item.id },
                            }),
                          )
                        }
                      >
                        ✕
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          <Button
            variant="outline-danger"
            size="sm"
            className="mt-3"
            onClick={() =>
              dispatch(
                showConfirm({
                  message: "Are you sure you want to empty your cart?",
                  type: "confirm",
                  actionType: "CLEAR_CART",
                }),
              )
            }
          >
            Clear Cart
          </Button>
        </Col>

        <Col xs={12} lg={4}>
          <div className="p-4 rounded shadow-sm">
            <h4 className="mb-4 fw-bold">Order Summary</h4>
            <div className="d-flex justify-content-between mb-3 fs-5">
              <span>Subtotal:</span>
              <span className="fw-bold text-success">
                ${totalSubtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-muted small mb-4">
              Taxes and shipping calculated at checkout.
            </p>
            <Button className="w-100 btn-custom-accent py-2 fw-bold fs-5" onClick={() =>
              dispatch(
                triggerAlert({
                  message: "Comming soon ...",
                  type: "info",
                }),
              )
            }>
              Proceed to Checkout
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Cart;

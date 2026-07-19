import { useSelector, useDispatch } from "react-redux";
import Toast from "react-bootstrap/Toast";
import Button from "react-bootstrap/Button";
import {
  hideConfirm,
  triggerAlert,
  ALERT_TYPES,
} from "../store/Slices/alertSlice";
import { logout } from "../store/slices/authSlice";
import { removeFromCart, clearCart } from "../store/Slices/cartSlice";

function ConfirmModal() {
  const confirmState = useSelector((state) => state.alert.confirm);
  const dispatch = useDispatch();

  if (!confirmState) return null;

  const handleConfirmAction = () => {
    if (confirmState.actionType === "LOGOUT_USER") {
      dispatch(logout());
      dispatch(
        triggerAlert({
          message: `Goodbye ${confirmState.payload?.name || ""}`,
          type: ALERT_TYPES.INFO,
        }),
      );
    }

    if (confirmState.actionType === "REMOVE_ITEM") {
      const itemId = confirmState.payload?.id;
      if (itemId) {
        dispatch(removeFromCart(itemId));

        dispatch(
          triggerAlert({
            message: `Item {id: ${itemId}} removed from cart successfully`,
            type: "success",
          }),
        );
      }
    }

    if (confirmState.actionType === "CLEAR_CART") {
      dispatch(clearCart());
      dispatch(
        triggerAlert({
          message: `Cart empty now!`,
          type: "success",
        }),
      );
    }

    dispatch(hideConfirm());
  };

  return (
    <>
      <style>{`
        .blur-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 10050;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      `}</style>

      <div className="blur-overlay">
        <Toast
          bg="warning"
          className="shadow-lg border-0 overflow-hidden"
          style={{ minWidth: "350px" }}
        >
          <Toast.Header closeButton={false}>
            <strong className="me-auto">Confirm Action</strong>
          </Toast.Header>
          <Toast.Body className="text-dark">
            <div className="fs-6 fw-semibold">{confirmState.message}</div>
            <div className="d-flex justify-content-end gap-2 mt-3 border-top pt-2 border-dark border-opacity-10">
              <Button
                variant="dark"
                size="sm"
                className="fw-bold px-3"
                onClick={handleConfirmAction}
              >
                Confirm
              </Button>
              <Button
                variant="outline-dark"
                size="sm"
                onClick={() => dispatch(hideConfirm())}
              >
                Cancel
              </Button>
            </div>
          </Toast.Body>
        </Toast>
      </div>
    </>
  );
}

export default ConfirmModal;

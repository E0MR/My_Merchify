import { useSelector, useDispatch } from "react-redux";
import Toast from "react-bootstrap/Toast";
import ToastContainer from "react-bootstrap/ToastContainer";
import { clearAlert } from "../store/Slices/alertSlice";

const typeConfig = {
  success: {
    bg: "success",
    text: "text-white",
    title: "Success",
    barColor: "#ffffff80",
  },
  info: {
    bg: "info",
    text: "text-dark",
    title: "Info.",
    barColor: "#00000040",
  },
  warning: {
    bg: "warning",
    text: "text-dark",
    title: "Warning",
    barColor: "#00000040",
  },
  error: {
    bg: "danger",
    text: "text-white",
    title: "Error",
    barColor: "#ffffff80",
  },
};

function MyAlert() {
  const regularAlerts = useSelector((state) => state.alert.alerts);
  const dispatch = useDispatch();

  return (
    <>
      <style>{`
        @keyframes shrinkBar {
          from { width: 100%; }
          to { width: 0%; }
        }
        .toast-progress-bar {
          height: 4px;
          width: 100%;
          animation: shrinkBar 1s linear forwards;
        }
      `}</style>

      <ToastContainer
        className="position-fixed top-0 end-0 p-3"
        style={{
          zIndex: 10000,
          minWidth: "320px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {regularAlerts.map((alert) => {
          const config = typeConfig[alert.alertType] || typeConfig.info;
          return (
            <div key={String(alert.id)} className="w-100 animate-toast">
              <Toast
                bg={config.bg}
                onClose={() => dispatch(clearAlert(alert.id))}
                className="shadow-lg border-0 overflow-hidden position-relative w-100"
                autohide={false}
              >
                <Toast.Header className="d-flex justify-content-between align-items-center">
                  <strong className="me-auto">{config.title}</strong>
                </Toast.Header>
                <Toast.Body className={config.text}>
                  <div>{alert.alertMessage}</div>
                </Toast.Body>
                <div
                  className="toast-progress-bar"
                  style={{ backgroundColor: config.barColor }}
                />
              </Toast>
            </div>
          );
        })}
      </ToastContainer>
    </>
  );
}

export default MyAlert;

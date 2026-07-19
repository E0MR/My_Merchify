import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const ALERT_TYPES = {
  INFO: "info",
  ERROR: "error",
  WARNING: "warning",
  SUCCESS: "success",
};

export const triggerAlert = createAsyncThunk(
  "alert/triggerAlert",
  async (alertData, { dispatch }) => {
    const id = alertData.id || Date.now();

    dispatch(setAlert({ ...alertData, id }));

    const duration = alertData.duration || 1000;
    await new Promise((resolve) => setTimeout(resolve, duration));
    dispatch(clearAlert(id));
  },
);

const initialState = {
  alerts: [],
  confirm: null,
};

const alertSlice = createSlice({
  name: "alert",
  initialState,
  reducers: {
    setAlert: (state, action) => {
      state.alerts.push({
        id: action.payload.id,
        alertMessage: action.payload.message || action.payload.alertMessage,
        alertType:
          action.payload.type || action.payload.alertType || ALERT_TYPES.INFO,
      });
    },
    clearAlert: (state, action) => {
      state.alerts = state.alerts.filter(
        (alert) => alert.id !== action.payload,
      );
    },
    clearAllAlerts: (state) => {
      state.alerts = [];
    },
    showConfirm: (state, action) => {
      state.confirm = {
        message: action.payload.message,
        actionType: action.payload.actionType || null,
        payload: action.payload.payload || null,
      };
    },
    hideConfirm: (state) => {
      state.confirm = null;
    },
  },
});

export const {
  setAlert,
  clearAlert,
  clearAllAlerts,
  showConfirm,
  hideConfirm,
} = alertSlice.actions;
export default alertSlice.reducer;

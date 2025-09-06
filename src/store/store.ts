import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import youthReducer from "./slices/youthSlice";
import companiesReducer from "./slices/companiesSlice";
import jobsReducer from "./slices/jobsSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    youth: youthReducer,
    companies: companiesReducer,
    jobs: jobsReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

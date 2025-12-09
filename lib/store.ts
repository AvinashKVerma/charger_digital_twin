import { configureStore } from "@reduxjs/toolkit";
import chargerReducer from "./slices/chargerSlice";
import statusReducer from "./slices/statusSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      charger: chargerReducer,
      status: statusReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

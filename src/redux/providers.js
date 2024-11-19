// redux/providers.js
"use client";
import { store, persistor } from "./store";
const { Provider } = require("react-redux");
import { PersistGate } from "redux-persist/integration/react";

export function Providers({ children }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}

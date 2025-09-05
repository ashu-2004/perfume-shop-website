import { configureStore } from "@reduxjs/toolkit";
import fetchStatusSlice from "./fetchStatus";
import itemSlice from "./itemSlice";

const config = configureStore({
    reducer: {
      items: itemSlice.reducer,
      fetchStatus:fetchStatusSlice.reducer,
    },
  });

export default config;
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import questionReducer from "../features/question/questionSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    question: questionReducer,
  },
});

export default store;
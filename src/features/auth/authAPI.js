import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const registerAPI = (data) =>
  API.post("/auth/register", data);

export const loginAPI = (data) =>
  API.post("/auth/login", data);
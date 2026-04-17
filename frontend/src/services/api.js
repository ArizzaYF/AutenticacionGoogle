import axios from "axios";

const api = axios.create({
  baseURL: "https://jubilant-eureka-wwj4xrrjqxv2ggrq-3000.app.github.dev",
  withCredentials: true
});

export default api;

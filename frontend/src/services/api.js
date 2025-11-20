import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // sesuaikan jika backend port beda
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

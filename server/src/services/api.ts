import axios from "axios";

export const api = axios.create({
  baseURL: "http://YOUR_IP:5000/api",
});
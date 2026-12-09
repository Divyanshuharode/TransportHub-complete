import api from "./api";

export const loginAdmin = (data) => api.post("/login", data);
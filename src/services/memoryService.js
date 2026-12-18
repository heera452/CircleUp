import api from "./api";

export const uploadMemory = (formData) =>
  api.post("/memories", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });

export const getMemories = () => api.get("/memories");
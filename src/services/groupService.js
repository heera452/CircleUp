import api from "./api";

export const getGroups = () => api.get("/groups");
export const createGroup = (data) => api.post("/groups", data);
export const getGroupById = (id) => api.get(`/groups/${id}`);
export const joinGroup = (data) => api.post("/groups/join", data);
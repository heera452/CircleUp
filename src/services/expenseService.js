import api from "./api";

export const getExpenses = (groupId) =>
  api.get(`/groups/${groupId}/expenses`);

export const createExpense = (groupId, data) =>
  api.post(`/groups/${groupId}/expenses`, data);
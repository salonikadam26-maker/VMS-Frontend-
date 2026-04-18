import api from "./api";

export const getVisitors = () => api.get("/visitors");
export const getVisitorById = (id) => api.get(`/visitors/${id}`);
export const createVisitor = (visitorData) => api.post("/visitors", visitorData);
export const updateVisitor = (id, visitorData) => api.put(`/visitors/${id}`, visitorData);
export const deleteVisitor = (id) => api.delete(`/visitors/${id}`);
export const checkoutVisitor = (id) => api.post(`/visitors/${id}`);

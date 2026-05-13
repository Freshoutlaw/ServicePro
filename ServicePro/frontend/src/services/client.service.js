// client.service.js
import api from "./api";

/* ========================= */
/* 📥 GET ALL CLIENTS */
/* ========================= */
export const getClients = async () => {
  const res = await api.get("/clients");
  return res.data;
};

/* ========================= */
/* 📄 GET SINGLE CLIENT */
/* ========================= */
export const getClientById = async (id) => {
  const res = await api.get(`/clients/${id}`);
  return res.data;
};

/* ========================= */
/* ➕ CREATE CLIENT */
/* ========================= */
export const createClient = async (data) => {
  const res = await api.post("/clients", data);
  return res.data;
};

/* ========================= */
/* ✏️ UPDATE CLIENT */
/* ========================= */
export const updateClient = async ({ id, data }) => {
  const res = await api.put(`/clients/${id}`, data);
  return res.data;
};

/* ========================= */
/* ❌ DELETE CLIENT */
/* ========================= */
export const deleteClient = async (id) => {
  const res = await api.delete(`/clients/${id}`);
  return res.data;
};
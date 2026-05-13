// quote.service.js
import api from "./api";

/* ========================= */
/* 📥 GET ALL QUOTES */
/* ========================= */
export const getQuotes = async () => {
  const res = await api.get("/quotes");
  return res.data;
};

/* ========================= */
/* 📄 GET SINGLE QUOTE */
/* ========================= */
export const getQuoteById = async (id) => {
  const res = await api.get(`/quotes/${id}`);
  return res.data;
};

/* ========================= */
/* ➕ CREATE QUOTE */
/* ========================= */
export const createQuote = async (data) => {
  const res = await api.post("/quotes", data);
  return res.data;
};

/* ========================= */
/* ❌ DELETE */
/* ========================= */
export const deleteQuote = async (id) => {
  const res = await api.delete(`/quotes/${id}`);
  return res.data;
};
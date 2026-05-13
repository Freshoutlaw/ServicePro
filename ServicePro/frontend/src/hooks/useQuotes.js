// useQuotes.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getQuotes,
  getQuoteById,
  createQuote,
  deleteQuote,
} from "@/services/quote.service";

/* ========================= */
/* 📥 ALL */
/* ========================= */
export const useQuotes = () => {
  return useQuery({
    queryKey: ["quotes"],
    queryFn: getQuotes,
  });
};

/* ========================= */
/* 📄 SINGLE */
/* ========================= */
export const useQuote = (id) => {
  return useQuery({
    queryKey: ["quote", id],
    queryFn: () => getQuoteById(id),
    enabled: !!id,
  });
};

/* ========================= */
/* ➕ CREATE */
/* ========================= */
export const useCreateQuote = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createQuote,
    onSuccess: () => {
      qc.invalidateQueries(["quotes"]);
    },
  });
};

/* ========================= */
/* ❌ DELETE */
/* ========================= */
export const useDeleteQuote = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: deleteQuote,
    onSuccess: () => {
      qc.invalidateQueries(["quotes"]);
    },
  });
};
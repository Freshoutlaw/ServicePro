// useClients.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getClients,
  getClientById,
  createClient,
  deleteClient,
} from "@/services/client.service";

/* ========================= */
/* 📥 ALL CLIENTS */
/* ========================= */
export const useClients = () => {
  return useQuery({
    queryKey: ["clients"],
    queryFn: getClients,
  });
};

/* ========================= */
/* 📄 SINGLE CLIENT */
/* ========================= */
export const useClient = (id) => {
  return useQuery({
    queryKey: ["client", id],
    queryFn: () => getClientById(id),
    enabled: !!id,
  });
};

/* ========================= */
/* ➕ CREATE */
/* ========================= */
export const useCreateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createClient,
    onSuccess: () => {
      queryClient.invalidateQueries(["clients"]);
    },
  });
};

/* ========================= */
/* ❌ DELETE */
/* ========================= */
export const useDeleteClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteClient,
    onSuccess: () => {
      queryClient.invalidateQueries(["clients"]);
    },
  });
};
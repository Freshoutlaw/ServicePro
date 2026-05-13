import { BrowserRouter } from "react-router-dom";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useEffect } from "react";

import AppRoutes from "@/routes/AppRoutes";
import { Toaster } from "@/components/ui/toaster";
import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";

/* ========================= */
/* ⚙️ QUERY CLIENT */
/* ========================= */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    },
    mutations: {
      retry: 1,
    },
  },
});

/* ========================= */
/* 🚀 APP ROOT */
/* ========================= */
function App() {
  const hydrateAuth = useAuthStore((state) => state.hydrate);
  const initTheme = useUIStore((state) => state.initTheme);

  useEffect(() => {
    hydrateAuth();
    initTheme();
  }, [hydrateAuth, initTheme]);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
        <Toaster />
      </BrowserRouter>

      {import.meta.env.DEV && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}

export default App;
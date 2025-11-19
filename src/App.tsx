import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Animals from "./pages/Animals";
import Lots from "./pages/Lots";
import ComingSoon from "./pages/ComingSoon";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/animals" element={<Animals />} />
            <Route path="/lots" element={<Lots />} />
            <Route
              path="/diets"
              element={
                <ComingSoon
                  title="Dietas"
                  description="Gerencie as dietas e ingredientes"
                />
              }
            />
            <Route
              path="/financial"
              element={
                <ComingSoon
                  title="Financeiro"
                  description="Controle de contas a pagar e receber"
                />
              }
            />
            <Route
              path="/inventory"
              element={
                <ComingSoon
                  title="Estoque"
                  description="Controle de insumos e produtos"
                />
              }
            />
            <Route
              path="/tasks"
              element={
                <ComingSoon
                  title="Tarefas"
                  description="Planejamento e acompanhamento de atividades"
                />
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

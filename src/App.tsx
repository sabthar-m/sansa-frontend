import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { lazy, Suspense } from "react";
import LoadingSpinner from "./components/LoadingSpinner";
import AuthButton from "./components/AuthButton";

// Lazy load pages for better performance
// Critical: Code splitting reduces initial bundle size and improves First Contentful Paint
const TicketsList = lazy(() => import("./pages/TicketsList"));
const TicketDetails = lazy(() => import("./pages/TicketDetails"));
const TicketForm = lazy(() => import("./pages/TicketForm"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));

// Configure React Query client with optimized defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Critical: Prevents aggressive refetching on window focus for better UX
      refetchOnWindowFocus: false,
      // Retry failed requests 1 time before showing error
      retry: 1,
      // Cache data for 5 minutes
      staleTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-background">
          {/* Persistent header with auth button - always visible */}
          <header className="border-b bg-background sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex justify-end">
              <AuthButton />
            </div>
          </header>

          <Suspense fallback={<LoadingSpinner message="Loading page..." />}>
            <Routes>
              <Route path="/" element={<Navigate to="/tickets" replace />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/tickets" element={<TicketsList />} />
              <Route path="/tickets/new" element={<TicketForm />} />
              <Route path="/tickets/:id" element={<TicketDetails />} />
              <Route path="/tickets/:id/edit" element={<TicketForm />} />
              <Route path="*" element={<Navigate to="/tickets" replace />} />
            </Routes>
          </Suspense>
        </div>
      </Router>
      <Toaster position="top-right" richColors expand={false} />
    </QueryClientProvider>
  );
}

export default App;

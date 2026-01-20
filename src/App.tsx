import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; 

import { WebpSupportProvider } from "./context/WebpSupportContext";
import UnderConstruction from "./components/UnderConstruction";
import Home from "./components/Home";


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, 
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WebpSupportProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/under-construction" element={<UnderConstruction />} />
            <Route
              path="*"
              element={<Navigate to="/under-construction" replace />}
            />
          </Routes>
        </BrowserRouter>
      </WebpSupportProvider>
    </QueryClientProvider>
  );
}

export default App;

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { WebpSupportProvider } from "./context/WebpSupportContext";

import UnderConstruction from "./components/UnderConstruction";
import Home from "./components/Home";

function App() {
  return (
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
  );
}

export default App;

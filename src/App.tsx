import Home from "./components/layout/Home";
import { WebpSupportProvider } from "./context/WebpSupportContext";

function App() {
  return (
    <WebpSupportProvider>
      <Home />
    </WebpSupportProvider>
  );
}

export default App;

import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import DeparturePage from "./pages/DeparturePage";
import ArrivalPage from "./pages/ArrivalPage";
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/DeparturePage" element={<DeparturePage />} />
      <Route path="/ArrivalPage" element={<ArrivalPage />} />
    </Routes>

  );
}

export default App;

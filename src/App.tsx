import { BrowserRouter, Route, Routes } from "react-router";
import Components from "./pages/componentes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="components" element={<Components />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

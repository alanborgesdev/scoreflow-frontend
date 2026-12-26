import { BrowserRouter, Route, Routes } from "react-router";
import { AdminMusicas } from "./pages/AdminMusicas";
import { FormMusica } from "./pages/FormMusica";
import { ListaMusicas } from "./pages/ListaMusicas";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ListaMusicas />} />
        <Route path="/admin" element={<AdminMusicas />} />
        <Route path="/admin/nova" element={<FormMusica />} />
        <Route path="/admin/musicas/:id" element={<FormMusica />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

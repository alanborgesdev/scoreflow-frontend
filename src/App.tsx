import { BrowserRouter, Route, Routes } from "react-router";
import { AdminMusicas } from "./pages/AdminMusicas";
import { FormMusica } from "./pages/FormMusica";
import { ListaMusicas } from "./pages/ListaMusicas";
import { FormPartitura } from "./pages/FormPartitura";
import { DetalheMusica } from "./pages/DetalheMusica";
import { Login } from "./pages/Login";
import { RotaProtegida } from "./components/RotaProtegida";
import { Assistente } from "./pages/Assistente";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<ListaMusicas />} />
                <Route path="/login" element={<Login />} />
                <Route path="/assistente" element={<Assistente />} />
                <Route element={<RotaProtegida />}>
                    <Route path="/admin" element={<AdminMusicas />} />
                    <Route path="/admin/nova" element={<FormMusica />} />
                    <Route path="/admin/musicas/:id" element={<FormMusica />} />
                    <Route
                        path="/admin/musicas/:id/partitura"
                        element={<FormPartitura />}
                    />
                </Route>
                <Route path="/musicas/:id" element={<DetalheMusica />} />
                <Route path="*" element={<ListaMusicas />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

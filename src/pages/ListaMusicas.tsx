import { useEffect, useState } from "react";
import {
    listarCompositores,
    listarInstrumentos,
    type Instrumento,
} from "../services/api";
import { EstadoLista } from "../components/EstadoLista";
import { useMusicas } from "../hooks/useMusicas";
import { Link } from "react-router";
import { Paginacao } from "../components/Paginacao";

const campo = "w-full rounded-lg border border-slate-300 bg-white p-3";

export function ListaMusicas() {
    const [busca, setBusca] = useState("");
    const [instrumentoId, setInstrumentoId] = useState("");
    const [compositor, setCompositor] = useState("");
    const [pagina, setPagina] = useState(1);
    const [instrumentos, setInstrumentos] = useState<Instrumento[]>([]);
    const [compositores, setCompositores] = useState<string[]>([]);
    const { musicas, totalPaginas, carregando, erro, recarregar } = useMusicas(
        busca,
        instrumentoId,
        compositor,
        pagina,
    );

    function filtrar(atualizar: (valor: string) => void, valor: string) {
        atualizar(valor);
        setPagina(1);
    }

    useEffect(() => {
        const controller = new AbortController();
        listarCompositores(controller.signal)
            .then(setCompositores)
            .catch(console.error);
        return () => controller.abort();
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        listarInstrumentos(controller.signal)
            .then(setInstrumentos)
            .catch(console.error);
        return () => controller.abort();
    }, []);

    return (
        <main className="mx-auto max-w-xl p-4 text-slate-900">
            <h1 className="mb-6 text-3xl font-bold text-indigo-700">
                ScoreFlow
            </h1>

            <label className="mb-3 block text-sm font-medium">
                Buscar música
                <input
                    className={campo}
                    placeholder="Título ou compositor..."
                    value={busca}
                    onChange={(e) => filtrar(setBusca, e.target.value)}
                />
            </label>

            <label className="mb-3 block text-sm font-medium">
                Compositor
                <select
                    className={campo}
                    value={compositor}
                    onChange={(e) => filtrar(setCompositor, e.target.value)}
                >
                    <option value="">Todos os compositores</option>
                    {compositores.map((nome) => (
                        <option key={nome} value={nome}>
                            {nome}
                        </option>
                    ))}
                </select>
            </label>

            <label className="mb-6 block text-sm font-medium">
                Instrumento
                <select
                    className={campo}
                    value={instrumentoId}
                    onChange={(e) => filtrar(setInstrumentoId, e.target.value)}
                >
                    <option value="">Todos os instrumentos</option>
                    {instrumentos.map((instrumento) => (
                        <option key={instrumento.id} value={instrumento.id}>
                            {instrumento.nome}
                        </option>
                    ))}
                </select>
            </label>

            <h2 className="mb-3 text-lg font-semibold">Músicas disponíveis</h2>

            <EstadoLista
                carregando={carregando}
                erro={erro}
                vazia={musicas.length === 0}
                onTentarNovamente={recarregar}
            />

            <ul className="space-y-3">
                {!carregando &&
                    musicas.map((musica) => (
                        <li key={musica.id}>
                            <Link
                                to={`/musicas/${musica.id}`}
                                className="block rounded-lg border border-slate-300 p-4 hover:border-indigo-700"
                            >
                                <p className="font-semibold">{musica.titulo}</p>
                                <p className="text-sm text-slate-600">
                                    {musica.compositor}
                                </p>
                            </Link>
                        </li>
                    ))}
            </ul>

            <Paginacao
                pagina={pagina}
                totalPaginas={totalPaginas}
                onMudar={setPagina}
            />

            <footer className="mt-8 border-t border-slate-200 pt-4 text-center">
                <Link
                    to="/admin"
                    className="inline-block p-2 text-sm text-indigo-700"
                >
                    Área do administrador
                </Link>
            </footer>
        </main>
    );
}

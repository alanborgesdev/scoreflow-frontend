import { useEffect, useState } from "react";
import { listarInstrumentos, type Instrumento } from "../services/api";
import { EstadoLista } from "../components/EstadoLista";
import { useMusicas } from "../hooks/useMusicas";

const campo = "w-full rounded-lg border border-slate-300 bg-white p-3";

export function ListaMusicas() {
    const [busca, setBusca] = useState("");
    const [instrumentoId, setInstrumentoId] = useState("");
    const [instrumentos, setInstrumentos] = useState<Instrumento[]>([]);
    const { musicas, carregando, erro, recarregar } = useMusicas(
        busca,
        instrumentoId,
    );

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
                    onChange={(e) => setBusca(e.target.value)}
                />
            </label>

            <label className="mb-6 block text-sm font-medium">
                Instrumento
                <select
                    className={campo}
                    value={instrumentoId}
                    onChange={(e) => setInstrumentoId(e.target.value)}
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
                        <li
                            key={musica.id}
                            className="rounded-lg border border-slate-300 p-4"
                        >
                            <p className="font-semibold">{musica.titulo}</p>
                            <p className="text-sm text-slate-600">
                                {musica.compositor}
                            </p>
                        </li>
                    ))}
            </ul>
        </main>
    );
}

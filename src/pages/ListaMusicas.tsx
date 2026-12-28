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
import { AssistantWidget } from "../components/AssistantWidget";

const foco =
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-500";

function classeCampo(ativo: boolean) {
    const cor = ativo
        ? "border-indigo-700 bg-indigo-50"
        : "border-slate-300 bg-white";
    return `h-12 w-full rounded-lg border-2 px-3 font-normal ${cor} ${foco}`;
}

function textoPartituras(total: number) {
    if (total === 0) return "Sem partitura";
    return total === 1 ? "1 partitura" : `${total} partituras`;
}

export function ListaMusicas() {
    const [busca, setBusca] = useState("");
    const [instrumentoId, setInstrumentoId] = useState("");
    const [compositor, setCompositor] = useState("");
    const [pagina, setPagina] = useState(1);
    const [instrumentos, setInstrumentos] = useState<Instrumento[]>([]);
    const [compositores, setCompositores] = useState<string[]>([]);
    const { musicas, total, totalPaginas, carregando, erro, recarregar } =
        useMusicas(busca, instrumentoId, compositor, pagina);

    function filtrar(atualizar: (valor: string) => void, valor: string) {
        atualizar(valor);
        setPagina(1);
    }

    const temFiltro = Boolean(busca || compositor || instrumentoId);

    function limparFiltros() {
        setBusca("");
        setCompositor("");
        setInstrumentoId("");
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
        <div className="min-h-screen bg-slate-100 text-slate-900">
            <header className="bg-indigo-700 px-4 pt-4 pb-14 text-white sm:pt-6 sm:pb-16">
                <div className="mx-auto flex max-w-4xl items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-700">
                        <svg
                            className="size-6"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M9 18V5l12-2v13" />
                            <circle cx="6" cy="18" r="3" />
                            <circle cx="18" cy="16" r="3" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold leading-tight">
                            ScoreFlow
                        </h1>
                        <p className="text-sm text-indigo-100">
                            Partituras em PDF, em domínio público ou autorizadas
                        </p>
                    </div>
                </div>
            </header>

            <main className="mx-auto -mt-11 max-w-4xl px-4 pb-24">
                <section
                    aria-label="Pesquisa"
                    className="mb-6 rounded-2xl bg-white p-4 shadow-md"
                >
                    <div className="grid gap-3 md:grid-cols-3">
                        <label className="grid gap-1 text-sm font-semibold">
                            Buscar música
                            <input
                                className={classeCampo(busca !== "")}
                                placeholder="Título ou compositor..."
                                value={busca}
                                onChange={(e) =>
                                    filtrar(setBusca, e.target.value)
                                }
                            />
                        </label>

                        <label className="grid gap-1 text-sm font-semibold">
                            Compositor
                            <select
                                className={classeCampo(compositor !== "")}
                                value={compositor}
                                onChange={(e) =>
                                    filtrar(setCompositor, e.target.value)
                                }
                            >
                                <option value="">Todos os compositores</option>
                                {compositores.map((nome) => (
                                    <option key={nome} value={nome}>
                                        {nome}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="grid gap-1 text-sm font-semibold">
                            Instrumento
                            <select
                                className={classeCampo(instrumentoId !== "")}
                                value={instrumentoId}
                                onChange={(e) =>
                                    filtrar(setInstrumentoId, e.target.value)
                                }
                            >
                                <option value="">Todos os instrumentos</option>
                                {instrumentos.map((instrumento) => (
                                    <option
                                        key={instrumento.id}
                                        value={instrumento.id}
                                    >
                                        {instrumento.nome}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <div className="mt-2 flex min-h-11 flex-wrap items-center justify-between gap-2">
                        <p role="status" className="text-sm text-slate-600">
                            {!carregando &&
                                !erro &&
                                (total === 1
                                    ? "1 música encontrada"
                                    : `${total} músicas encontradas`)}
                        </p>
                        {temFiltro && (
                            <button
                                type="button"
                                onClick={limparFiltros}
                                className={`min-h-11 rounded-lg border border-indigo-200 bg-indigo-50 px-3 text-sm font-semibold text-indigo-800 ${foco}`}
                            >
                                ✕ Limpar filtros
                            </button>
                        )}
                    </div>
                </section>

                <h2 className="mb-3 text-lg font-semibold">
                    Músicas disponíveis
                </h2>

                <EstadoLista
                    carregando={carregando}
                    erro={erro}
                    vazia={musicas.length === 0}
                    onTentarNovamente={recarregar}
                />

                <ul className="grid auto-rows-fr gap-3 md:grid-cols-2">
                    {!carregando &&
                        musicas.map((musica) => (
                            <li key={musica.id}>
                                <Link
                                    to={`/musicas/${musica.id}`}
                                    className={`group flex h-full min-h-24 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition hover:-translate-y-0.5 hover:border-indigo-700 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none ${foco}`}
                                >
                                    <span
                                        aria-hidden="true"
                                        className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-700"
                                    >
                                        {musica.titulo.charAt(0)}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="line-clamp-2 font-semibold wrap-anywhere">
                                            {musica.titulo}
                                        </span>
                                        <span className="block text-sm text-slate-600">
                                            {musica.compositor}
                                        </span>
                                        {musica.totalPartituras !==
                                            undefined && (
                                            <span className="mt-1 block text-xs font-semibold text-indigo-800">
                                                {textoPartituras(
                                                    musica.totalPartituras,
                                                )}
                                            </span>
                                        )}
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className="flex size-8 shrink-0 items-center justify-center rounded-full border border-indigo-200 text-indigo-700 group-hover:bg-indigo-700 group-hover:text-white"
                                    >
                                        →
                                    </span>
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
            <AssistantWidget />
        </div>
    );
}

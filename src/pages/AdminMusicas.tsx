import { Link, useNavigate } from "react-router";
import { EstadoLista } from "../components/EstadoLista";
import { useMusicas } from "../hooks/useMusicas";
import { excluirMusica, type Musica } from "../services/api";
import { sair } from "../services/auth";
import { useState } from "react";
import { Paginacao } from "../components/Paginacao";
import { PaginaAdmin } from "../components/PaginaAdmin";

export function AdminMusicas() {
    const [pagina, setPagina] = useState(1);
    const { musicas, totalPaginas, carregando, erro, recarregar } = useMusicas(
        "",
        "",
        "",
        pagina,
    );
    const navigate = useNavigate();

    function handleSair() {
        sair();
        navigate("/login");
    }

    async function handleExcluir(musica: Musica) {
        if (!window.confirm(`Excluir "${musica.titulo}"?`)) return;

        try {
            await excluirMusica(musica.id);
            if (musicas.length === 1 && pagina > 1) setPagina(pagina - 1);
            else recarregar();
        } catch (e) {
            window.alert(
                e instanceof Error ? e.message : "Não foi possível excluir.",
            );
        }
    }

    return (
        <PaginaAdmin
            titulo="Músicas cadastradas"
            larga
            acao={
                <button
                    type="button"
                    onClick={handleSair}
                    className="min-h-11 px-2 text-sm"
                >
                    Sair
                </button>
            }
        >
            <Link
                to="/admin/nova"
                className="mb-4 block rounded-xl border-2 border-indigo-700 bg-white p-3 text-center font-semibold text-indigo-700 shadow-md"
            >
                Nova música
            </Link>

            <EstadoLista
                carregando={carregando}
                erro={erro}
                vazia={musicas.length === 0}
                onTentarNovamente={recarregar}
            />

            <ul className="grid auto-rows-fr gap-3 md:grid-cols-2">
                {!carregando &&
                    musicas.map((musica) => (
                        <li
                            key={musica.id}
                            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3.5"
                        >
                            <div className="mb-3 flex flex-1 items-center gap-3">
                                <span
                                    aria-hidden="true"
                                    className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-700"
                                >
                                    {musica.titulo.charAt(0)}
                                </span>
                                <div className="min-w-0">
                                    <p className="line-clamp-2 font-semibold wrap-anywhere">
                                        {musica.titulo}
                                    </p>
                                    <p className="text-sm text-slate-600">
                                        {musica.compositor}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Link
                                    to={`/admin/musicas/${musica.id}`}
                                    className="flex-1 rounded-lg border border-slate-300 p-2 text-center hover:border-indigo-700"
                                >
                                    Editar
                                </Link>
                                <Link
                                    to={`/admin/musicas/${musica.id}/partitura`}
                                    className="flex-1 rounded-lg border border-slate-300 p-2 text-center hover:border-indigo-700"
                                >
                                    Partitura
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => handleExcluir(musica)}
                                    className="flex-1 rounded-lg border border-slate-300 p-2 text-red-700 hover:border-red-700"
                                >
                                    Excluir
                                </button>
                            </div>
                        </li>
                    ))}
            </ul>

            <Paginacao
                pagina={pagina}
                totalPaginas={totalPaginas}
                onMudar={setPagina}
            />
        </PaginaAdmin>
    );
}

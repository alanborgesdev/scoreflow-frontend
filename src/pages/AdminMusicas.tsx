import { Link, useNavigate } from "react-router";
import { EstadoLista } from "../components/EstadoLista";
import { useMusicas } from "../hooks/useMusicas";
import { excluirMusica, type Musica } from "../services/api";
import { sair } from "../services/auth";
import { useState } from "react";
import { Paginacao } from "../components/Paginacao";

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
        } catch {
            window.alert("Não foi possível excluir a música.");
        }
    }

    return (
        <main className="mx-auto max-w-xl p-4 text-slate-900">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Músicas cadastradas</h1>
                <button
                    type="button"
                    onClick={handleSair}
                    className="text-indigo-700"
                >
                    Sair
                </button>
            </div>

            <Link
                to="/admin/nova"
                className="mb-4 block rounded-lg bg-indigo-700 p-3 text-center font-semibold text-white"
            >
                Nova música
            </Link>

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
                            <p className="mb-3 text-sm text-slate-600">
                                {musica.compositor}
                            </p>
                            <div className="flex gap-2">
                                <Link
                                    to={`/admin/musicas/${musica.id}`}
                                    className="flex-1 rounded-lg border border-slate-300 p-2 text-center"
                                >
                                    Editar
                                </Link>
                                <Link
                                    to={`/admin/musicas/${musica.id}/partitura`}
                                    className="flex-1 rounded-lg border border-slate-300 p-2 text-center"
                                >
                                    Partitura
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => handleExcluir(musica)}
                                    className="flex-1 rounded-lg border border-slate-300 p-2 text-red-700"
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
        </main>
    );
}

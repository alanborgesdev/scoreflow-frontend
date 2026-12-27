import { useEffect, useState, type SubmitEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { obterMusica, salvarMusica } from "../services/api";

const campo = "w-full rounded-lg border border-slate-300 bg-white p-3";

export function FormMusica() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [titulo, setTitulo] = useState("");
    const [compositor, setCompositor] = useState("");
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(Boolean(id));

    useEffect(() => {
        if (!id) return;
        const controller = new AbortController();
        obterMusica(id, controller.signal)
            .then((musica) => {
                setTitulo(musica.titulo);
                setCompositor(musica.compositor);
                setCarregando(false);
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setErro("Não foi possível carregar a música.");
                    setCarregando(false);
                }
            });
        return () => controller.abort();
    }, [id]);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSalvando(true);
        setErro("");

        try {
            await salvarMusica({ titulo, compositor }, id);
            navigate("/admin");
        } catch (e) {
            // TypeError é falha de conexão, com mensagem em inglês
            setErro(
                e instanceof Error && !(e instanceof TypeError)
                    ? e.message
                    : "Não foi possível salvar.",
            );
            setSalvando(false);
        }
    }

    return (
        <main className="mx-auto max-w-xl p-4 text-slate-900">
            <Link to="/admin" className="text-indigo-700">
                ← Voltar
            </Link>
            <h1 className="my-4 text-2xl font-bold">
                {id ? "Editar música" : "Nova música"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block text-sm font-medium">
                    Título
                    <input
                        className={campo}
                        required
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)}
                    />
                </label>

                <label className="block text-sm font-medium">
                    Compositor
                    <input
                        className={campo}
                        required
                        value={compositor}
                        onChange={(e) => setCompositor(e.target.value)}
                    />
                </label>

                {erro && (
                    <p role="alert" className="text-red-700">
                        {erro}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={salvando || carregando}
                    className="w-full rounded-lg bg-indigo-700 p-3 font-semibold text-white disabled:opacity-50"
                >
                    {salvando ? "Salvando..." : "Salvar"}
                </button>
            </form>
        </main>
    );
}

import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { entrar, entrarComoVisitante } from "../services/api";
import { PaginaAdmin } from "../components/PaginaAdmin";

const campo =
    "w-full rounded-lg border-2 border-slate-300 bg-white p-3 font-normal";

export function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [entrando, setEntrando] = useState(false);
    const [erro, setErro] = useState("");

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setEntrando(true);
        setErro("");

        try {
            await entrar(email, senha);
            navigate("/admin");
        } catch (e) {
            setErro(
                e instanceof Error ? e.message : "Não foi possível entrar.",
            );
            setEntrando(false);
        }
    }

    async function handleVisitante() {
        setEntrando(true);
        setErro("");

        try {
            await entrarComoVisitante();
            navigate("/admin");
        } catch (e) {
            setErro(
                e instanceof Error && !(e instanceof TypeError)
                    ? e.message
                    : "Não foi possível entrar.",
            );
            setEntrando(false);
        }
    }

    return (
        <PaginaAdmin titulo="Área do administrador" voltar="/">
            <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-2xl bg-white p-5 shadow-md"
            >
                <label className="block text-sm font-medium">
                    E-mail
                    <input
                        type="email"
                        autoComplete="username"
                        className={campo}
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </label>

                <label className="block text-sm font-medium">
                    Senha
                    <input
                        type="password"
                        autoComplete="current-password"
                        className={campo}
                        required
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                    />
                </label>

                {erro && (
                    <p role="alert" className="text-red-700">
                        {erro}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={entrando}
                    className="w-full rounded-lg bg-indigo-700 p-3 font-semibold text-white disabled:opacity-50"
                >
                    {entrando ? "Entrando..." : "Entrar"}
                </button>
            </form>

            <button
                type="button"
                onClick={handleVisitante}
                disabled={entrando}
                className="mt-4 w-full rounded-xl border-2 border-indigo-700 bg-white p-3 font-semibold text-indigo-700 disabled:opacity-50"
            >
                Entrar como visitante
            </button>
            <p className="mt-2 text-center text-sm text-slate-600">
                Conheça a área administrativa sem alterar os dados.
            </p>
        </PaginaAdmin>
    );
}

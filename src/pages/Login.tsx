import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import { entrar } from "../services/api";

const campo = "w-full rounded-lg border border-slate-300 bg-white p-3";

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
      setErro(e instanceof Error ? e.message : "Não foi possível entrar.");
      setEntrando(false);
    }
  }

  return (
    <main className="mx-auto max-w-xl p-4 text-slate-900">
      <Link to="/" className="text-indigo-700">← Voltar</Link>
      <h1 className="my-4 text-2xl font-bold">Entrar como administrador</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-medium">
          E-mail
          <input type="email" autoComplete="username" className={campo} required
            value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>

        <label className="block text-sm font-medium">
          Senha
          <input type="password" autoComplete="current-password" className={campo} required
            value={senha} onChange={(e) => setSenha(e.target.value)} />
        </label>

        {erro && <p role="alert" className="text-red-700">{erro}</p>}

        <button type="submit" disabled={entrando}
          className="w-full rounded-lg bg-indigo-700 p-3 font-semibold text-white disabled:opacity-50">
          {entrando ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}

import { Link } from "react-router";
import { Chat } from "../components/Chat";
import { useAssistente } from "../hooks/useAssistente";

export function Assistente() {
    const assistente = useAssistente();

    return (
        <div className="flex h-dvh flex-col bg-slate-100 text-slate-900">
            <header className="bg-indigo-700 px-4 py-3 text-white">
                <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3">
                    <h1 className="text-xl font-bold">Maestro</h1>
                    <Link
                        to="/"
                        className="flex min-h-11 items-center rounded-lg border border-white/50 px-3 text-sm font-semibold hover:bg-white/10"
                    >
                        ← Voltar para o catálogo
                    </Link>
                </div>
            </header>
            <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col bg-white">
                <Chat assistente={assistente} />
            </main>
        </div>
    );
}

import { useRef, useState } from "react";
import { useAssistente } from "../hooks/useAssistente";
import { Chat } from "./Chat";

const foco =
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-500";

// nota musical com um brilho: música e IA
function IconeMaestro() {
    return (
        <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18V6l8-2" />
            <circle cx="6" cy="18" r="3" />
            <path d="M18 9l1.2 3.3L22.500 13.500l-3.300 1.200L18 18l-1.200-3.300L13.500 13.500l3.300-1.200z" fill="currentColor" stroke="none" />
        </svg>
    );
}

export function AssistantWidget() {
    const [aberto, setAberto] = useState(false);
    const assistente = useAssistente();
    const botao = useRef<HTMLButtonElement>(null);

    function minimizar() {
        setAberto(false);
        requestAnimationFrame(() => botao.current?.focus());
    }

    function encerrar() {
        assistente.limpar();
        minimizar();
    }

    const botaoCabecalho = `flex size-11 items-center justify-center rounded-lg text-xl hover:bg-white/15 ${foco}`;

    return (
        <>
            {aberto && (
                <section
                    role="dialog"
                    aria-label="Maestro, assistente do ScoreFlow"
                    onKeyDown={(e) => e.key === "Escape" && minimizar()}
                    className="fixed inset-0 z-50 flex h-dvh flex-col overflow-hidden bg-white text-slate-900 transition duration-200 motion-reduce:transition-none sm:inset-auto sm:right-4 sm:bottom-24 sm:h-[min(36rem,calc(100dvh-7rem))] sm:w-96 sm:rounded-2xl sm:border sm:border-slate-200 sm:shadow-2xl starting:translate-y-3 starting:opacity-0"
                >
                    <header className="flex items-center gap-3 bg-indigo-700 px-3 py-2 text-white">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-700">
                            <IconeMaestro />
                        </span>
                        <div className="min-w-0 flex-1">
                            <h2 className="font-bold leading-tight">Maestro</h2>
                            <p className="text-xs text-indigo-100">
                                Assistente inteligente do ScoreFlow
                            </p>
                        </div>
                        <button type="button" onClick={minimizar} aria-label="Minimizar conversa" title="Minimizar" className={botaoCabecalho}>
                            −
                        </button>
                        <button type="button" onClick={encerrar} aria-label="Fechar e encerrar conversa" title="Fechar e encerrar" className={botaoCabecalho}>
                            ✕
                        </button>
                    </header>
                    <Chat assistente={assistente} autoFocus />
                </section>
            )}

            <button
                ref={botao}
                type="button"
                onClick={() => (aberto ? minimizar() : setAberto(true))}
                aria-expanded={aberto}
                aria-label="Conversar com o Maestro"
                className={`group fixed right-4 bottom-4 z-40 flex h-14 items-center gap-2 rounded-full bg-indigo-700 px-4 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-800 motion-reduce:transform-none motion-reduce:transition-none ${foco}`}
            >
                <IconeMaestro />
                Maestro
                <span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-full mb-2 hidden rounded-lg bg-slate-900 px-2 py-1 text-xs whitespace-nowrap group-hover:block group-focus-visible:block">
                    Conversar com o Maestro
                </span>
            </button>
        </>
    );
}

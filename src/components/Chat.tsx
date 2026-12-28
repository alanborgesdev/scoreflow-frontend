import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router";
import type { useAssistente } from "../hooks/useAssistente";
import { obterMusica, type Musica } from "../services/api";

const sugestoes = [
    "Encontre partituras de Bach.",
    "Quero músicas para violino.",
    "Quais partituras temos para piano?",
    "Procure músicas de Beethoven.",
];

const foco =
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-500";

const balaoUsuario =
    "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-indigo-700 px-4 py-2.5 whitespace-pre-line wrap-anywhere text-white";

const balaoMaestro =
    "mr-auto max-w-[90%] rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-2.5 whitespace-pre-line wrap-anywhere text-slate-900";

function CartaoMusica({ musica }: { musica: Musica }) {
    const [detalhe, setDetalhe] = useState("");

    // a API do assistente não traz o instrumento: vem do detalhe da música
    useEffect(() => {
        const controller = new AbortController();
        obterMusica(String(musica.id), controller.signal)
            .then(({ partituras }) => {
                const nomes = partituras.map((p) => p.instrumento.nome);
                setDetalhe(
                    [...new Set(nomes)].join(", ") || "Sem partitura disponível",
                );
            })
            .catch(() => {
                if (!controller.signal.aborted) setDetalhe("");
            });
        return () => controller.abort();
    }, [musica.id]);

    return (
        <li className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="text-sm font-semibold wrap-anywhere">
                {musica.titulo}
            </p>
            <p className="text-sm text-slate-600">{musica.compositor}</p>
            {detalhe && (
                <p className="mt-1 text-xs font-semibold text-indigo-800">
                    {detalhe}
                </p>
            )}
            <Link
                to={`/musicas/${musica.id}`}
                aria-label={`Abrir partitura: ${musica.titulo}`}
                className={`mt-2 inline-flex min-h-10 items-center rounded-lg bg-indigo-50 px-3 text-sm font-semibold text-indigo-800 hover:bg-indigo-100 ${foco}`}
            >
                Abrir partitura →
            </Link>
        </li>
    );
}

export function Chat({
    assistente,
    autoFocus,
}: {
    assistente: ReturnType<typeof useAssistente>;
    autoFocus?: boolean;
}) {
    const { conversas, enviada, carregando, erro, enviar } = assistente;
    const [texto, setTexto] = useState("");
    const area = useRef<HTMLDivElement>(null);
    const inicio = conversas.length === 0 && !enviada;

    // rola só a área de mensagens, sem mexer na página
    useEffect(() => {
        const elemento = area.current;
        if (elemento && !inicio) elemento.scrollTop = elemento.scrollHeight;
    }, [conversas, enviada, erro, inicio]);

    function mandar() {
        const pergunta = texto.trim();
        if (carregando || pergunta.length < 3) return;
        setTexto("");
        enviar(pergunta);
    }

    function aoEnviar(evento: FormEvent) {
        evento.preventDefault();
        mandar();
    }

    return (
        <>
            <div ref={area} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
                {inicio && (
                    <>
                        <p className={balaoMaestro}>
                            {"Olá! Sou o Maestro. 🎼\n\nPosso ajudar você a encontrar partituras por música, compositor ou instrumento.\n\nO que vamos tocar hoje?"}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {sugestoes.map((sugestao) => (
                                <li key={sugestao}>
                                    <button
                                        type="button"
                                        onClick={() => enviar(sugestao)}
                                        className={`min-h-10 rounded-full border border-indigo-200 bg-white px-3 text-left text-sm font-semibold text-indigo-800 hover:bg-indigo-50 ${foco}`}
                                    >
                                        {sugestao}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </>
                )}

                <div role="log" aria-label="Conversa" className="grid gap-3">
                    {conversas.map((conversa, indice) => (
                        <div key={indice} className="grid gap-2">
                            <p className={balaoUsuario}>{conversa.pergunta}</p>
                            <p className={balaoMaestro}>{conversa.resposta}</p>
                            {conversa.musicas.length > 0 ? (
                                <ul className="grid gap-2">
                                    {conversa.musicas.map((musica) => (
                                        <CartaoMusica key={musica.id} musica={musica} />
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm text-slate-600">
                                    Nenhuma partitura nesta resposta. Tente outro
                                    título, compositor ou instrumento.
                                </p>
                            )}
                        </div>
                    ))}
                    {enviada && <p className={balaoUsuario}>{enviada}</p>}
                </div>

                <p role="status" className="mt-3 text-sm text-slate-600">
                    {carregando && (
                        <span className="animate-pulse motion-reduce:animate-none">
                            Maestro está digitando...
                        </span>
                    )}
                </p>
                {erro && (
                    <div role="alert" className="mt-2 rounded-xl bg-red-50 p-3 text-sm text-red-800">
                        <p>{erro}</p>
                        <button
                            type="button"
                            onClick={() => enviar(enviada)}
                            className={`mt-2 min-h-10 rounded-lg border border-red-300 bg-white px-3 font-semibold ${foco}`}
                        >
                            Tentar de novo
                        </button>
                    </div>
                )}
            </div>

            <form onSubmit={aoEnviar} className="flex items-end gap-2 border-t border-slate-200 bg-white p-3">
                <textarea
                    aria-label="Sua pergunta"
                    placeholder="Pergunte ao Maestro..."
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
                        e.preventDefault();
                        mandar();
                    }}
                    autoFocus={autoFocus}
                    rows={2}
                    maxLength={200}
                    className={`min-w-0 flex-1 resize-none rounded-xl border-2 border-slate-300 px-3 py-2 text-base ${foco}`}
                />
                <button
                    type="submit"
                    aria-label="Enviar pergunta"
                    disabled={carregando || texto.trim().length < 3}
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white hover:bg-indigo-800 disabled:opacity-50 ${foco}`}
                >
                    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />
                    </svg>
                </button>
            </form>
        </>
    );
}

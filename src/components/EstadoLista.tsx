import { useEffect, useState } from "react";

type Props = {
    carregando: boolean;
    erro: boolean;
    vazia: boolean;
    onTentarNovamente: () => void;
};

function AvisoDemora() {
    const [visivel, setVisivel] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisivel(true), 5000);
        return () => clearTimeout(timer);
    }, []);

    if (!visivel) return null;

    return (
        <p className="mb-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-center text-sm text-amber-900">
            <strong className="block">Acordando o servidor...</strong>A primeira
            visita pode levar até 1 minuto.
        </p>
    );
}

export function EstadoLista({
    carregando,
    erro,
    vazia,
    onTentarNovamente,
}: Props) {
    if (carregando) {
        return (
            <div role="status">
                <span className="sr-only">Carregando músicas...</span>
                <AvisoDemora />
                <div aria-hidden="true" className="grid gap-3 md:grid-cols-2">
                    {[1, 2, 3, 4].map((n) => (
                        <div
                            key={n}
                            className="flex min-h-24 animate-pulse items-center gap-3 rounded-2xl bg-white p-3.5 motion-reduce:animate-none"
                        >
                            <div className="size-11 shrink-0 rounded-xl bg-slate-200" />
                            <div className="flex-1 space-y-2">
                                <div className="h-4 w-3/5 rounded bg-slate-200" />
                                <div className="h-3 w-2/5 rounded bg-slate-200" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (erro) {
        return (
            <div
                role="alert"
                className="rounded-2xl border border-red-300 bg-red-50 p-5 text-center"
            >
                <p className="font-bold text-red-800">
                    Não foi possível carregar as músicas.
                </p>
                <p className="mb-3 text-sm text-red-900">
                    O servidor pode levar até 1 minuto para acordar.
                </p>
                <button
                    type="button"
                    onClick={onTentarNovamente}
                    className="min-h-11 rounded-lg bg-indigo-700 px-4 font-semibold text-white"
                >
                    Tentar novamente
                </button>
            </div>
        );
    }

    if (vazia) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-400 bg-white p-6 text-center">
                <p className="font-bold">Nenhuma música encontrada.</p>
                <p className="text-sm text-slate-600">
                    Tente outro título ou remova algum filtro.
                </p>
            </div>
        );
    }

    return null;
}

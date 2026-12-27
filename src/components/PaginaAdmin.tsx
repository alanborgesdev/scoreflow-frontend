import type { ReactNode } from "react";
import { Link } from "react-router";
import { ehVisitante } from "../services/auth";

type Props = {
    titulo: string;
    voltar?: string;
    acao?: ReactNode;
    larga?: boolean;
    children: ReactNode;
};

export function PaginaAdmin({ titulo, voltar, acao, larga, children }: Props) {
    const largura = larga ? "max-w-4xl" : "max-w-2xl";

    return (
        <div className="min-h-screen bg-slate-100 text-slate-900">
            <header className="bg-indigo-700 px-4 pt-2 pb-14 text-white sm:pb-16">
                <div className={`mx-auto ${largura}`}>
                    <div className="flex min-h-11 items-center justify-between">
                        {voltar ? (
                            <Link to={voltar} className="py-2 text-sm">
                                ← Voltar
                            </Link>
                        ) : (
                            <span className="text-sm font-semibold">
                                ScoreFlow
                            </span>
                        )}
                        {acao}
                    </div>
                    <div className="mt-1 flex items-center gap-3">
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
                        <h1 className="text-2xl font-bold leading-tight">
                            {titulo}
                        </h1>
                    </div>
                </div>
            </header>

            <main className={`mx-auto -mt-11 px-4 pb-8 ${largura}`}>
                {" "}
                {ehVisitante() && (
                    <p className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm font-semibold text-amber-900 shadow-md">
                        Modo demonstração: você pode navegar, mas nada é
                        alterado.
                    </p>
                )}
                {children}
            </main>
        </div>
    );
}

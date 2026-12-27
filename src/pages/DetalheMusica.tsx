import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import {
    obterMusica,
    type MusicaDetalhe,
    type Partitura,
} from "../services/api";

// a biblioteca de PDF é pesada: só é baixada na página da música
const VisualizadorPdf = lazy(() => import("../components/VisualizadorPdf"));

const licencas: Record<Partitura["licenca"], string> = {
    DOMINIO_PUBLICO: "Domínio público",
    CC_BY: "CC BY",
    CC_BY_SA: "CC BY-SA",
};

const foco =
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-500";

export function DetalheMusica() {
    const { id = "" } = useParams();
    const [musica, setMusica] = useState<MusicaDetalhe>();
    const [erro, setErro] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        obterMusica(id, controller.signal)
            .then(setMusica)
            .catch(() => {
                if (!controller.signal.aborted) setErro(true);
            });
        return () => controller.abort();
    }, [id]);

    return (
        <div className="min-h-screen bg-slate-100 text-slate-900">
            <header className="bg-indigo-700 px-4 pt-2 pb-16 text-white">
                <div className="mx-auto max-w-2xl">
                    <Link
                        to="/"
                        className={`inline-block py-3 text-sm ${foco}`}
                    >
                        ← Voltar para a lista
                    </Link>
                    {musica && (
                        <>
                            <h1 className="text-2xl font-bold wrap-anywhere sm:text-3xl">
                                {musica.titulo}
                            </h1>
                            <p className="text-lg text-indigo-100">
                                {musica.compositor}
                            </p>
                        </>
                    )}
                </div>
            </header>

            <main className="mx-auto -mt-11 max-w-2xl space-y-3 px-4 pb-8">
                {erro && (
                    <p
                        role="alert"
                        className="rounded-2xl bg-white p-5 text-red-700 shadow-md"
                    >
                        Não foi possível carregar a música.
                    </p>
                )}
                {!erro && !musica && (
                    <p
                        role="status"
                        className="rounded-2xl bg-white p-5 shadow-md"
                    >
                        Carregando música...
                    </p>
                )}

                {musica?.partituras.length === 0 && (
                    <div className="rounded-2xl bg-white p-6 text-center shadow-md">
                        <p className="font-bold">
                            Nenhuma partitura disponível
                        </p>
                        <p className="text-sm text-slate-600">
                            Esta música ainda não tem um PDF publicado.
                        </p>
                        <Link
                            to="/"
                            className={`inline-block p-3 text-indigo-700 underline ${foco}`}
                        >
                            Ver outras músicas
                        </Link>
                    </div>
                )}

                {musica?.partituras.map((partitura) => (
                    <section
                        key={partitura.id}
                        className="rounded-2xl bg-white p-5 shadow-md"
                    >
                        <p className="text-sm text-slate-600">Instrumento</p>
                        <h2 className="mb-2 text-xl font-bold">
                            {partitura.instrumento.nome}
                        </h2>
                        <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800">
                            {licencas[partitura.licenca]}
                        </span>

                        <Suspense
                            fallback={
                                <p role="status" className="my-4">
                                    Carregando prévia...
                                </p>
                            }
                        >
                            <VisualizadorPdf url={partitura.arquivoUrl} />
                        </Suspense>

                        <a
                            href={partitura.arquivoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={`my-4 flex min-h-13 items-center justify-center rounded-xl bg-indigo-700 font-bold text-white shadow-lg hover:bg-indigo-800 ${foco}`}
                        >
                            Abrir PDF ↗&#xFE0E;
                        </a>

                        <dl className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 wrap-anywhere">
                            <dt className="text-sm text-slate-600">Fonte</dt>
                            <dd className="mb-2">
                                {partitura.fonteUrl?.startsWith("http") ? (
                                    <a
                                        href={partitura.fonteUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={`inline-block py-1 text-indigo-700 underline ${foco}`}
                                    >
                                        {partitura.fonte} ↗&#xFE0E;
                                    </a>
                                ) : (
                                    partitura.fonte
                                )}
                            </dd>
                            <dt className="text-sm text-slate-600">Crédito</dt>
                            <dd>{partitura.credito}</dd>
                        </dl>
                    </section>
                ))}
            </main>
        </div>
    );
}

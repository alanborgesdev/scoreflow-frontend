import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { obterMusica, type MusicaDetalhe, type Partitura } from "../services/api";

const licencas: Record<Partitura["licenca"], string> = {
  DOMINIO_PUBLICO: "Domínio público",
  CC_BY: "CC BY",
  CC_BY_SA: "CC BY-SA",
};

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
    <main className="mx-auto max-w-xl p-4 text-slate-900">
      <Link to="/" className="text-indigo-700">← Voltar</Link>

      {erro && <p role="alert" className="mt-4 text-red-700">Não foi possível carregar a música.</p>}
      {!erro && !musica && <p className="mt-4">Carregando música...</p>}

      {musica && (
        <>
          <h1 className="mt-4 text-2xl font-bold">{musica.titulo}</h1>
          <p className="mb-6 text-slate-600">{musica.compositor}</p>

          <h2 className="mb-3 text-lg font-semibold">Partituras</h2>
          {musica.partituras.length === 0 && <p>Nenhuma partitura disponível.</p>}

          <ul className="space-y-3">
            {musica.partituras.map((partitura) => (
              <li key={partitura.id} className="rounded-lg border border-slate-300 p-4">
                <p className="font-semibold">{partitura.instrumento.nome}</p>
                <p className="mb-3 text-sm text-slate-600">
                  {licencas[partitura.licenca]} · Fonte: {partitura.fonte} · Crédito: {partitura.credito}
                </p>
                <a
                  href={partitura.arquivoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-lg bg-indigo-700 p-3 text-center font-semibold text-white"
                >
                  Abrir PDF
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

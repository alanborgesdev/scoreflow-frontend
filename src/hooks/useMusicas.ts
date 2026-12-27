import { useEffect, useState } from "react";
import { listarMusicas, type Musica } from "../services/api";

export function useMusicas(busca = "", instrumentoId = "", compositor = "") {
  const [tentativa, setTentativa] = useState(0);
  const [resultado, setResultado] = useState({
    chave: "",
    musicas: [] as Musica[],
    erro: false,
  });
  const chave = JSON.stringify([busca, instrumentoId, compositor, tentativa]);

  useEffect(() => {
    const controller = new AbortController();

    listarMusicas(busca, instrumentoId, compositor, controller.signal)
      .then((musicas) => setResultado({ chave, musicas, erro: false }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setResultado({ chave, musicas: [], erro: true });
        }
      });

    return () => controller.abort();
  }, [busca, instrumentoId, compositor, chave]);

  const carregando = resultado.chave !== chave;

  return {
    musicas: resultado.musicas,
    carregando,
    erro: !carregando && resultado.erro,
    recarregar: () => setTentativa((n) => n + 1),
  };
}

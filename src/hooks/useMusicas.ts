import { useEffect, useState } from "react";
import { listarMusicas, type Musica } from "../services/api";

export function useMusicas(busca = "", instrumentoId = "", compositor = "", pagina = 1) {
    const [tentativa, setTentativa] = useState(0);
    const [resultado, setResultado] = useState({
        chave: "",
        musicas: [] as Musica[],
        totalPaginas: 1,
        erro: false,
    });
    const chave = JSON.stringify([busca, instrumentoId, compositor, pagina, tentativa]);

    useEffect(() => {
        const controller = new AbortController();

        listarMusicas(busca, instrumentoId, compositor, pagina, controller.signal)
            .then(({ musicas, totalPaginas }) =>
                setResultado({ chave, musicas, totalPaginas, erro: false }),
            )
            .catch(() => {
                if (!controller.signal.aborted) {
                    setResultado({ chave, musicas: [], totalPaginas: 1, erro: true });
                }
            });

        return () => controller.abort();
    }, [busca, instrumentoId, compositor, pagina, chave]);

    const carregando = resultado.chave !== chave;

    return {
        musicas: resultado.musicas,
        totalPaginas: resultado.totalPaginas,
        carregando,
        erro: !carregando && resultado.erro,
        recarregar: () => setTentativa((n) => n + 1),
    };
}

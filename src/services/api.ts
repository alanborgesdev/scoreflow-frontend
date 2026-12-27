const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export type Musica = { id: number; titulo: string; compositor: string };
export type Instrumento = { id: number; nome: string };

async function get<T>(caminho: string, signal?: AbortSignal): Promise<T> {
    const resposta = await fetch(`${API_URL}${caminho}`, { signal });
    if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
    return resposta.json();
}

export function listarMusicas(
    busca: string,
    instrumentoId: string,
    signal?: AbortSignal,
) {
    const params = new URLSearchParams();
    if (busca) params.set("busca", busca);
    if (instrumentoId) params.set("instrumentoId", instrumentoId);
    return get<Musica[]>(`/musicas?${params}`, signal);
}

export function listarInstrumentos(signal?: AbortSignal) {
    return get<Instrumento[]>("/instrumentos", signal);
}

export type DadosMusica = Omit<Musica, "id">;

export type Partitura = {
    id: number;
    arquivoUrl: string;
    fonte: string;
    licenca: "DOMINIO_PUBLICO" | "CC_BY" | "CC_BY_SA";
    credito: string;
    instrumento: Instrumento;
};

export type MusicaDetalhe = Musica & { partituras: Partitura[] };

export function obterMusica(id: string, signal?: AbortSignal) {
    return get<MusicaDetalhe>(`/musicas/${id}`, signal);
}

export async function salvarMusica(dados: DadosMusica, id?: string) {
    const resposta = await fetch(`${API_URL}/musicas/${id ?? ""}`, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
    });
    if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
}

export async function excluirMusica(id: number) {
    const resposta = await fetch(`${API_URL}/musicas/${id}`, {
        method: "DELETE",
    });
    if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
}

export async function enviarPartitura(musicaId: string, dados: FormData) {
    const resposta = await fetch(`${API_URL}/musicas/${musicaId}/partituras`, {
        method: "POST",
        body: dados, // sem Content-Type: o navegador define o limite do multipart
    });
    if (!resposta.ok) {
        const corpo = await resposta.json().catch(() => null);
        throw new Error(corpo?.message ?? `Erro ${resposta.status}`);
    }
}

export async function excluirPartitura(musicaId: string, partituraId: number) {
  const resposta = await fetch(`${API_URL}/musicas/${musicaId}/partituras/${partituraId}`, {
    method: "DELETE",
  });
  if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
}

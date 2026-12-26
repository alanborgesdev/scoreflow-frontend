const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export type Musica = { id: number; titulo: string; compositor: string };
export type Instrumento = { id: number; nome: string };

async function get<T>(caminho: string, signal?: AbortSignal): Promise<T> {
  const resposta = await fetch(`${API_URL}${caminho}`, { signal });
  if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
  return resposta.json();
}

export function listarMusicas(busca: string, instrumentoId: string, signal?: AbortSignal) {
  const params = new URLSearchParams();
  if (busca) params.set("busca", busca);
  if (instrumentoId) params.set("instrumentoId", instrumentoId);
  return get<Musica[]>(`/musicas?${params}`, signal);
}

export function listarInstrumentos(signal?: AbortSignal) {
  return get<Instrumento[]>("/instrumentos", signal);
}

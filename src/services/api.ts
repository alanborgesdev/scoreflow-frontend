import { guardarToken, obterToken, sair } from "./auth";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export type Musica = {
    id: number;
    titulo: string;
    compositor: string;
    totalPartituras?: number;
};

export type Instrumento = { id: number; nome: string };

async function get<T>(caminho: string, signal?: AbortSignal): Promise<T> {
    const resposta = await fetch(`${API_URL}${caminho}`, { signal });
    if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
    return resposta.json();
}

export type PaginaMusicas = {
    musicas: Musica[];
    total: number;
    totalPaginas: number;
};

export function listarMusicas(
    busca: string,
    instrumentoId: string,
    compositor: string,
    pagina: number,
    signal?: AbortSignal,
) {
    const params = new URLSearchParams({ pagina: String(pagina) });
    if (busca) params.set("busca", busca);
    if (instrumentoId) params.set("instrumentoId", instrumentoId);
    if (compositor) params.set("compositor", compositor);
    return get<PaginaMusicas>(`/musicas?${params}`, signal);
}

export function listarCompositores(signal?: AbortSignal) {
    return get<string[]>("/musicas/compositores", signal);
}

export function listarInstrumentos(signal?: AbortSignal) {
    return get<Instrumento[]>("/instrumentos", signal);
}

export type DadosMusica = Omit<Musica, "id">;

export type Partitura = {
    id: number;
    arquivoUrl: string;
    fonte: string;
    fonteUrl?: string | null;
    licenca: "DOMINIO_PUBLICO" | "CC_BY" | "CC_BY_SA";
    credito: string;
    instrumento: Instrumento;
};

export type MusicaDetalhe = Musica & { partituras: Partitura[] };

export function obterMusica(id: string, signal?: AbortSignal) {
    return get<MusicaDetalhe>(`/musicas/${id}`, signal);
}

export async function entrar(email: string, senha: string) {
    const resposta = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
    });
    if (resposta.status === 429)
        throw new Error("Muitas tentativas. Aguarde 1 minuto.");
    const corpo = await resposta.json().catch(() => null);
    if (!resposta.ok)
        throw new Error(corpo?.message ?? `Erro ${resposta.status}`);
    guardarToken(corpo.token);
}

export async function entrarComoVisitante() {
    const resposta = await fetch(`${API_URL}/auth/visitante`, {
        method: "POST",
    });
    if (resposta.status === 429)
        throw new Error("Muitas tentativas. Aguarde 1 minuto.");
    if (!resposta.ok) throw new Error("Não foi possível entrar.");
    guardarToken((await resposta.json()).token);
}

async function alterar(caminho: string, method: string, body?: BodyInit) {
    const headers: Record<string, string> = {
        Authorization: `Bearer ${obterToken()}`,
    };
    if (typeof body === "string") headers["Content-Type"] = "application/json";

    const resposta = await fetch(`${API_URL}${caminho}`, {
        method,
        headers,
        body,
    });

    if (resposta.status === 401) {
        sair(); // token vencido ou inválido
        window.location.assign("/login");
    }
    if (!resposta.ok) {
        const corpo = await resposta.json().catch(() => null);
        throw new Error(corpo?.message ?? `Erro ${resposta.status}`);
    }
}

export function salvarMusica(dados: DadosMusica, id?: string) {
    return alterar(
        `/musicas/${id ?? ""}`,
        id ? "PUT" : "POST",
        JSON.stringify(dados),
    );
}

export function excluirMusica(id: number) {
    return alterar(`/musicas/${id}`, "DELETE");
}

export function enviarPartitura(musicaId: string, dados: FormData) {
    return alterar(`/musicas/${musicaId}/partituras`, "POST", dados);
}

export function excluirPartitura(musicaId: string, partituraId: number) {
    return alterar(`/musicas/${musicaId}/partituras/${partituraId}`, "DELETE");
}

export function editarPartitura(
    musicaId: string,
    partituraId: number,
    dados: FormData,
) {
    return alterar(
        `/musicas/${musicaId}/partituras/${partituraId}`,
        "PUT",
        JSON.stringify(Object.fromEntries(dados)),
    );
}

export type RespostaAssistente = { resposta: string; musicas: Musica[] };

export async function perguntarAssistente(pergunta: string) {
    const resposta = await fetch(`${API_URL}/assistente`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pergunta }),
    });
    const corpo = await resposta.json().catch(() => null);
    if (!resposta.ok)
        throw new Error(corpo?.message ?? `Erro ${resposta.status}`);
    return corpo as RespostaAssistente;
}

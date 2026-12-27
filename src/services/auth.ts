const CHAVE = "scoreflow-token";

export const obterToken = () => localStorage.getItem(CHAVE);
export const guardarToken = (token: string) =>
    localStorage.setItem(CHAVE, token);
export const sair = () => localStorage.removeItem(CHAVE);

// lê o papel dentro do token só para exibir o aviso; quem bloqueia é a API
export function ehVisitante() {
    try {
        const dados = obterToken()!.split(".")[1];
        const json = atob(dados.replace(/-/g, "+").replace(/_/g, "/"));
        return JSON.parse(json).papel === "DEMO";
    } catch {
        return false;
    }
}

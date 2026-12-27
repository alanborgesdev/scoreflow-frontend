const CHAVE = "scoreflow-token";

export const obterToken = () => localStorage.getItem(CHAVE);
export const guardarToken = (token: string) => localStorage.setItem(CHAVE, token);
export const sair = () => localStorage.removeItem(CHAVE);

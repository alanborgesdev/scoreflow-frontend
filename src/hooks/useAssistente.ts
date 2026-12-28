import { useEffect, useState } from "react";
import { perguntarAssistente, type RespostaAssistente } from "../services/api";

export type Conversa = RespostaAssistente & { pergunta: string };

const CHAVE = "scoreflow:assistente";

// o histórico dura enquanto a aba estiver aberta
function lerHistorico(): Conversa[] {
    try {
        return JSON.parse(sessionStorage.getItem(CHAVE) ?? "[]");
    } catch {
        return [];
    }
}

export function useAssistente() {
    const [conversas, setConversas] = useState(lerHistorico);
    const [enviada, setEnviada] = useState("");
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");

    useEffect(() => {
        try {
            sessionStorage.setItem(CHAVE, JSON.stringify(conversas));
        } catch {
            // sem armazenamento, o histórico só não é guardado
        }
    }, [conversas]);

    async function enviar(texto: string) {
        if (carregando || texto.length < 3) return false;

        setEnviada(texto);
        setCarregando(true);
        setErro("");
        try {
            const dados = await perguntarAssistente(texto);
            setConversas((atuais) => [...atuais, { pergunta: texto, ...dados }]);
            setEnviada("");
        } catch (falha) {
            // o TypeError é a falha de rede do fetch, com mensagem em inglês
            setErro(
                falha instanceof Error && !(falha instanceof TypeError)
                    ? falha.message
                    : "Sem conexão com o servidor. Tente de novo.",
            );
        } finally {
            setCarregando(false);
        }
        return true;
    }

    function limpar() {
        setConversas([]);
        setEnviada("");
        setErro("");
    }

    return { conversas, enviada, carregando, erro, enviar, limpar };
}

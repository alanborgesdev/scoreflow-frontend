// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AssistantWidget } from "../src/components/AssistantWidget";
import { perguntarAssistente } from "../src/services/api";

vi.mock("../src/services/api", () => ({
    perguntarAssistente: vi.fn(),
    obterMusica: vi.fn(),
}));

function abrir() {
    render(
        <MemoryRouter>
            <AssistantWidget />
        </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Conversar com o Maestro" }));
}

function perguntar(texto: string) {
    const campo = screen.getByLabelText("Sua pergunta");
    fireEvent.change(campo, { target: { value: texto } });
    fireEvent.keyDown(campo, { key: "Enter" });
}

describe("AssistantWidget", () => {
    afterEach(() => {
        cleanup();
        sessionStorage.clear();
        vi.resetAllMocks();
    });

    it("envia com Enter e mantém a conversa ao minimizar", async () => {
        vi.mocked(perguntarAssistente).mockResolvedValue({ resposta: "Não achei.", musicas: [] });
        abrir();
        perguntar("Tem Liszt?");
        await screen.findByText("Não achei.");

        fireEvent.click(screen.getByRole("button", { name: "Minimizar conversa" }));
        expect(screen.queryByRole("dialog")).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Conversar com o Maestro" }));

        expect(screen.getByText("Não achei.")).toBeTruthy();
    });

    it("mostra o erro e permite tentar de novo", async () => {
        vi.mocked(perguntarAssistente)
            .mockRejectedValueOnce(new Error("Indisponível agora."))
            .mockResolvedValue({ resposta: "Achei.", musicas: [] });
        abrir();
        perguntar("Tem Bach?");
        fireEvent.click(await screen.findByRole("button", { name: "Tentar de novo" }));

        expect(await screen.findByText("Achei.")).toBeTruthy();
    });
});

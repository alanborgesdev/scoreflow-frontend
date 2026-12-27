// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ListaMusicas } from "../src/pages/ListaMusicas";
import {
    listarInstrumentos,
    listarMusicas,
    listarCompositores,
} from "../src/services/api";
import { MemoryRouter } from "react-router";

// substitui a API: os testes não precisam do backend ligado
vi.mock("../src/services/api", () => ({
    listarMusicas: vi.fn(),
    listarInstrumentos: vi.fn(),
    listarCompositores: vi.fn(),
}));

const minueto = { id: 1, titulo: "Minueto", compositor: "Bach" };

describe("ListaMusicas", () => {
    beforeEach(() => {
        vi.resetAllMocks();
        vi.mocked(listarInstrumentos).mockResolvedValue([]);
        vi.mocked(listarCompositores).mockResolvedValue([]);
    });
    afterEach(cleanup);

    it("mostra carregamento e depois as músicas", async () => {
        vi.mocked(listarMusicas).mockResolvedValue({
            musicas: [minueto],
            totalPaginas: 1,
        });

        render(<ListaMusicas />, { wrapper: MemoryRouter });

        expect(screen.getByText("Carregando músicas...")).toBeDefined();
        expect(await screen.findByText("Minueto")).toBeDefined();
        expect(screen.queryByText("Carregando músicas...")).toBeNull();
    });

    it("avisa quando não encontra músicas", async () => {
        vi.mocked(listarMusicas).mockResolvedValue({
            musicas: [],
            totalPaginas: 1,
        });

        render(<ListaMusicas />, { wrapper: MemoryRouter });

        expect(
            await screen.findByText("Nenhuma música encontrada."),
        ).toBeDefined();
    });

    it("permite tentar novamente depois de um erro", async () => {
        vi.mocked(listarMusicas)
            .mockRejectedValueOnce(new Error("sem conexão"))
            .mockResolvedValue({ musicas: [minueto], totalPaginas: 1 });

        render(<ListaMusicas />, { wrapper: MemoryRouter });
        fireEvent.click(
            await screen.findByRole("button", { name: "Tentar novamente" }),
        );

        expect(await screen.findByText("Minueto")).toBeDefined();
    });
});

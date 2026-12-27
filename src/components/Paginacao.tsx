type Props = {
    pagina: number;
    totalPaginas: number;
    onMudar: (pagina: number) => void;
};

const botao = "rounded-lg border border-slate-300 px-4 py-2 disabled:opacity-40";

export function Paginacao({ pagina, totalPaginas, onMudar }: Props) {
    if (totalPaginas <= 1) return null;

    return (
        <nav aria-label="Paginação" className="mt-4 flex items-center justify-between">
            <button type="button" className={botao} disabled={pagina <= 1} onClick={() => onMudar(pagina - 1)}>
                Anterior
            </button>
            <span className="text-sm">Página {pagina} de {totalPaginas}</span>
            <button type="button" className={botao} disabled={pagina >= totalPaginas} onClick={() => onMudar(pagina + 1)}>
                Próxima
            </button>
        </nav>
    );
}

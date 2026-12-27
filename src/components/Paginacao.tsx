type Props = {
    pagina: number;
    totalPaginas: number;
    onMudar: (pagina: number) => void;
};

const base =
    "min-h-11 min-w-11 rounded-lg border px-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:opacity-40";
const normal = `${base} border-slate-500 bg-white`;

export function Paginacao({ pagina, totalPaginas, onMudar }: Props) {
    if (totalPaginas <= 1) return null;

    const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1);

    return (
        <nav aria-label="Paginação" className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <button type="button" className={normal} disabled={pagina <= 1} onClick={() => onMudar(pagina - 1)}>
                ← Anterior
            </button>
            {paginas.map((numero) => (
                <button
                    key={numero}
                    type="button"
                    aria-label={`Página ${numero}`}
                    aria-current={numero === pagina ? "page" : undefined}
                    className={`${base} border-indigo-700 font-bold ${numero === pagina ? "bg-indigo-700 text-white" : "bg-white text-indigo-700"}`}
                    onClick={() => onMudar(numero)}
                >
                    {numero}
                </button>
            ))}
            <button type="button" className={normal} disabled={pagina >= totalPaginas} onClick={() => onMudar(pagina + 1)}>
                Próxima →
            </button>
        </nav>
    );
}

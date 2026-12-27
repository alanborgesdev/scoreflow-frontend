import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
).toString();

const botao =
    "size-11 rounded-lg border border-slate-500 bg-white text-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:opacity-40";

export default function VisualizadorPdf({ url }: { url: string }) {
    const area = useRef<HTMLDivElement>(null);
    const [largura, setLargura] = useState(0);
    const [paginas, setPaginas] = useState(0);
    const [pagina, setPagina] = useState(1);
    const [zoom, setZoom] = useState(1);

    // a página acompanha a largura disponível, inclusive ao girar o celular
    useEffect(() => {
        const observador = new ResizeObserver(([entrada]) =>
            setLargura(entrada.contentRect.width),
        );
        observador.observe(area.current!);
        return () => observador.disconnect();
    }, []);

    return (
        <div className="my-4">
            {paginas > 0 && (
                <div className="mb-2 flex flex-wrap justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                        <button type="button" className={botao} aria-label="Página anterior do PDF" disabled={pagina <= 1} onClick={() => setPagina(pagina - 1)}>
                            ‹
                        </button>
                        <span className="text-sm">Página {pagina} de {paginas}</span>
                        <button type="button" className={botao} aria-label="Próxima página do PDF" disabled={pagina >= paginas} onClick={() => setPagina(pagina + 1)}>
                            ›
                        </button>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <button type="button" className={botao} aria-label="Diminuir zoom" disabled={zoom <= 0.75} onClick={() => setZoom(zoom - 0.25)}>
                            −
                        </button>
                        <span className="min-w-11 text-center text-sm">{zoom * 100}%</span>
                        <button type="button" className={botao} aria-label="Aumentar zoom" disabled={zoom >= 2} onClick={() => setZoom(zoom + 0.25)}>
                            +
                        </button>
                    </div>
                </div>
            )}

            <div ref={area} className="max-h-[70vh] overflow-auto rounded-lg bg-slate-200 p-2">
                <Document
                    file={url}
                    onLoadSuccess={({ numPages }) => setPaginas(numPages)}
                    loading={<p role="status" className="p-4 text-center">Carregando partitura...</p>}
                    error={<p role="alert" className="p-4 text-center">Não foi possível mostrar a prévia. Use o botão Abrir PDF.</p>}
                >
                    {largura > 0 && (
                        <Page
                            pageNumber={pagina}
                            width={largura * zoom}
                            renderTextLayer={false}
                            renderAnnotationLayer={false}
                            className="mx-auto w-fit"
                        />
                    )}
                </Document>
            </div>
        </div>
    );
}

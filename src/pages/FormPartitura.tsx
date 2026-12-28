import { useEffect, useState, type SubmitEvent } from "react";
import { useParams } from "react-router";
import { PaginaAdmin } from "../components/PaginaAdmin";
import {
    editarPartitura,
    enviarPartitura,
    excluirPartitura,
    listarInstrumentos,
    obterMusica,
    type Instrumento,
    type Partitura,
} from "../services/api";

const campo =
    "w-full rounded-lg border-2 border-slate-300 bg-white p-3 font-normal";

export function FormPartitura() {
    const { id = "" } = useParams();
    const [instrumentos, setInstrumentos] = useState<Instrumento[]>([]);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");
    const [editando, setEditando] = useState<Partitura | null>(null);

    const [partituras, setPartituras] = useState<Partitura[]>([]);
    const [versao, setVersao] = useState(0); // muda para recarregar a lista

    useEffect(() => {
        const controller = new AbortController();
        obterMusica(id, controller.signal)
            .then((musica) => setPartituras(musica.partituras))
            .catch(() => {
                if (!controller.signal.aborted)
                    setErro("Não foi possível carregar as partituras.");
            });
        return () => controller.abort();
    }, [id, versao]);

    useEffect(() => {
        const controller = new AbortController();
        listarInstrumentos(controller.signal)
            .then(setInstrumentos)
            .catch(() => {
                if (!controller.signal.aborted)
                    setErro("Não foi possível carregar os instrumentos.");
            });
        return () => controller.abort();
    }, []);

    function escolher(partitura: Partitura | null) {
        setEditando(partitura);
        setErro("");
        setSucesso("");
        window.scrollTo(0, 0);
    }

    async function handleExcluir(partitura: Partitura) {
        if (
            !window.confirm(
                `Excluir a partitura de ${partitura.instrumento.nome}?`,
            )
        )
            return;

        setErro("");
        setSucesso("");
        try {
            await excluirPartitura(id, partitura.id);
            if (editando?.id === partitura.id) setEditando(null);
            setVersao((v) => v + 1);
        } catch (e) {
            setErro(
                e instanceof Error ? e.message : "Não foi possível excluir.",
            );
        }
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const dados = new FormData(form);
        const arquivo = dados.get("arquivo") as File | null;

        setErro("");
        setSucesso("");
        if (arquivo && arquivo.size > 10 * 1024 * 1024) {
            setErro("O PDF precisa ter até 10 MB.");
            return;
        }

        if (!editando) {
            const temArquivo = Boolean(arquivo?.size);
            if (temArquivo === Boolean(dados.get("arquivoLink"))) {
                setErro("Anexe um PDF ou cole o link, apenas um dos dois.");
                return;
            }
            if (!temArquivo) dados.delete("arquivo");
        }

        setEnviando(true);
        try {
            if (editando) {
                await editarPartitura(id, editando.id, dados);
                setEditando(null);
                setSucesso("Partitura atualizada!");
            } else {
                await enviarPartitura(id, dados);
                form.reset();
                setSucesso("Partitura enviada!");
            }
            setVersao((v) => v + 1);
        } catch (e) {
            setErro(
                e instanceof Error ? e.message : "Não foi possível salvar.",
            );
        } finally {
            setEnviando(false);
        }
    }

    return (
        <PaginaAdmin
            titulo={editando ? "Editar partitura" : "Enviar partitura"}
            voltar="/admin"
        >
            <form
                key={editando?.id ?? "nova"}
                onSubmit={handleSubmit}
                className="space-y-4 rounded-2xl bg-white p-5 shadow-md"
            >
                <label className="block text-sm font-medium">
                    Instrumento
                    <select
                        name="instrumentoId"
                        className={campo}
                        required
                        defaultValue={editando?.instrumento.id ?? ""}
                    >
                        <option value="" disabled>
                            Selecione
                        </option>
                        {instrumentos.map((instrumento) => (
                            <option key={instrumento.id} value={instrumento.id}>
                                {instrumento.nome}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="block text-sm font-medium">
                    Fonte
                    <input
                        name="fonte"
                        defaultValue={editando?.fonte}
                        className={campo}
                        required
                        placeholder="Ex.: Mutopia"
                    />
                </label>

                <label className="block text-sm font-medium">
                    Link da fonte (opcional)
                    <input
                        name="fonteUrl"
                        defaultValue={editando?.fonteUrl ?? ""}
                        type="url"
                        className={campo}
                        placeholder="https://..."
                    />
                </label>

                <label className="block text-sm font-medium">
                    Licença
                    <select
                        name="licenca"
                        className={campo}
                        required
                        defaultValue={editando?.licenca ?? ""}
                    >
                        <option value="" disabled>
                            Selecione
                        </option>
                        <option value="DOMINIO_PUBLICO">Domínio público</option>
                        <option value="CC_BY">CC BY</option>
                        <option value="CC_BY_SA">CC BY-SA</option>
                    </select>
                </label>

                <label className="block text-sm font-medium">
                    Crédito
                    <input
                        name="credito"
                        defaultValue={editando?.credito}
                        className={campo}
                        required
                    />
                </label>

                {!editando && (
                    <fieldset className="space-y-3 rounded-lg border-2 border-slate-200 p-3">
                        <legend className="px-1 text-sm font-semibold">
                            PDF: anexe o arquivo ou cole o link
                        </legend>
                        <label className="block text-sm font-medium">
                            Arquivo PDF
                            <input
                                name="arquivo"
                                type="file"
                                accept="application/pdf"
                                className={campo}
                            />
                        </label>
                        <label className="block text-sm font-medium">
                            Link do PDF na Mutopia
                            <input
                                name="arquivoLink"
                                type="url"
                                className={campo}
                                placeholder="https://www.mutopiaproject.org/..."
                            />
                        </label>
                    </fieldset>
                )}

                {erro && (
                    <p role="alert" className="text-red-700">
                        {erro}
                    </p>
                )}
                {sucesso && (
                    <p role="status" className="text-green-700">
                        {sucesso}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={enviando}
                    className="w-full rounded-lg bg-indigo-700 p-3 font-semibold text-white disabled:opacity-50"
                >
                    {enviando ? "Salvando..." : editando ? "Salvar" : "Enviar"}
                </button>
                {editando && (
                    <button
                        type="button"
                        onClick={() => escolher(null)}
                        className="w-full rounded-lg border-2 border-slate-300 p-3 font-semibold"
                    >
                        Cancelar
                    </button>
                )}
            </form>

            <h2 className="mt-8 mb-3 text-lg font-semibold">
                Partituras enviadas
            </h2>
            {partituras.length === 0 && <p>Nenhuma partitura enviada.</p>}
            <ul className="space-y-3">
                {partituras.map((partitura) => (
                    <li
                        key={partitura.id}
                        className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm"
                    >
                        <a
                            href={partitura.arquivoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-700"
                        >
                            {partitura.instrumento.nome}
                        </a>
                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => escolher(partitura)}
                                className="min-h-11 text-indigo-700"
                            >
                                Editar
                            </button>
                            <button
                                type="button"
                                onClick={() => handleExcluir(partitura)}
                                className="text-red-700"
                            >
                                Excluir
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </PaginaAdmin>
    );
}

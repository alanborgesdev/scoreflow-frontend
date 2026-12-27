import { useEffect, useState, type SubmitEvent } from "react";
import { Link, useParams } from "react-router";
import {
    enviarPartitura,
    listarInstrumentos,
    type Instrumento,
} from "../services/api";

const campo = "w-full rounded-lg border border-slate-300 bg-white p-3";

export function FormPartitura() {
    const { id = "" } = useParams();
    const [instrumentos, setInstrumentos] = useState<Instrumento[]>([]);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState(false);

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

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const dados = new FormData(form);
        const arquivo = dados.get("arquivo") as File;

        setErro("");
        setSucesso(false);
        if (arquivo.size > 10 * 1024 * 1024) {
            setErro("O PDF precisa ter até 10 MB.");
            return;
        }

        setEnviando(true);
        try {
            await enviarPartitura(id, dados);
            form.reset();
            setSucesso(true);
        } catch (e) {
            setErro(
                e instanceof Error ? e.message : "Não foi possível enviar.",
            );
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className="mx-auto max-w-xl p-4 text-slate-900">
            <Link to="/admin" className="text-indigo-700">
                ← Voltar
            </Link>
            <h1 className="my-4 text-2xl font-bold">Enviar partitura</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block text-sm font-medium">
                    Instrumento
                    <select
                        name="instrumentoId"
                        className={campo}
                        required
                        defaultValue=""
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
                        className={campo}
                        required
                        placeholder="Ex.: Mutopia"
                    />
                </label>

                <label className="block text-sm font-medium">
                    Licença
                    <select
                        name="licenca"
                        className={campo}
                        required
                        defaultValue=""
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
                    <input name="credito" className={campo} required />
                </label>

                <label className="block text-sm font-medium">
                    Arquivo PDF
                    <input
                        name="arquivo"
                        type="file"
                        accept="application/pdf"
                        className={campo}
                        required
                    />
                </label>

                {erro && (
                    <p role="alert" className="text-red-700">
                        {erro}
                    </p>
                )}
                {sucesso && (
                    <p role="status" className="text-green-700">
                        Partitura enviada!
                    </p>
                )}

                <button
                    type="submit"
                    disabled={enviando}
                    className="w-full rounded-lg bg-indigo-700 p-3 font-semibold text-white disabled:opacity-50"
                >
                    {enviando ? "Enviando..." : "Enviar"}
                </button>
            </form>
        </main>
    );
}

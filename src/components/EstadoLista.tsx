type Props = {
  carregando: boolean;
  erro: boolean;
  vazia: boolean;
  onTentarNovamente: () => void;
};

export function EstadoLista({ carregando, erro, vazia, onTentarNovamente }: Props) {
  if (carregando) {
    return <p role="status" className="text-slate-600">Carregando músicas...</p>;
  }

  if (erro) {
    return (
      <div role="alert">
        <p className="mb-2 text-red-700">Não foi possível carregar as músicas.</p>
        <button
          type="button"
          onClick={onTentarNovamente}
          className="rounded-lg border border-slate-300 px-4 py-2"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (vazia) {
    return <p className="text-slate-600">Nenhuma música encontrada.</p>;
  }

  return null;
}

# ScoreFlow frontend

## Objetivo

O ScoreFlow é uma plataforma para encontrar e abrir partituras em PDF por música e instrumento.

Visitantes buscam músicas e abrem as partituras em PDF sem login. Apenas o administrador cadastra, edita, exclui e envia arquivos.

## Demonstração

Acesse o projeto publicado: https://scoreflow-frontend-one.vercel.app

## Teste a área administrativa

Em [Área do administrador](https://scoreflow-frontend-one.vercel.app/login), clique em **Entrar como visitante**. Você pode navegar pelas telas sem senha e nenhum dado é alterado.

## Telas

![Lista de músicas com busca, filtros e paginação](screenshots/lista.png)

![Página da música com a partitura em PDF](screenshots/detalhe.png)

![Painel do administrador](screenshots/admin.png)

## Funcionalidades

- Busca por título ou compositor
- Filtros por compositor e instrumento
- Lista paginada
- PDF com fonte, licença e crédito
- Área do administrador para cadastrar, editar, excluir e enviar partituras
- Envio de PDF por arquivo ou por link da Mutopia
- Maestro, assistente com IA que encontra partituras a partir de perguntas em linguagem comum

## Decisões técnicas

- **Repositórios separados:** frontend e backend têm testes e deploy independentes.
- **Leitura pública:** visitantes consultam sem criar conta. Só o administrador altera dados.
- **Acessibilidade:** nota 100 no Lighthouse nas páginas de lista e de detalhe da música.
- **Assistente:** o widget e a página `/assistente` compartilham o mesmo chat e o histórico fica guardado enquanto a aba estiver aberta.

## Tecnologias

React, TypeScript, Vite, Tailwind CSS, Vitest, GitHub Actions e Vercel.

## Como rodar

É preciso ter o backend rodando na porta 3000.

    npm install
    npm run dev

## Repositório relacionado

[Backend](https://github.com/alanborgesdev/scoreflow-backend)

# EcoVolt

Aplicativo mobile desenvolvido com Ionic e Angular para a disciplina de
Programacao para Dispositivos Moveis, em conjunto com Ernandes Lorran.

## Tema

O EcoVolt simula uma loja de bicicletas eletricas com catalogo de produtos e
gerenciamento local dos dados.

## Funcionalidades

- Cadastro de bicicletas eletricas.
- Listagem de produtos em cards.
- Busca por nome, categoria, descricao, potencia ou autonomia.
- Tela de detalhes do produto.
- Edicao de produtos cadastrados.
- Exclusao com confirmacao.
- Validacao de campos obrigatorios.
- Persistencia local usando IndexedDB.

## Estrutura

- `src/app/home`: tela inicial.
- `src/app/pages/produtos`: catalogo e busca.
- `src/app/pages/produto-form`: cadastro e edicao.
- `src/app/pages/produto-detalhe`: leitura e exclusao.
- `src/app/pages/sobre`: resumo para apresentacao.
- `src/app/services`: servicos de banco local e produtos.
- `src/app/models`: modelo de dados.

## Banco de dados

Para rodar diretamente com `ionic serve`, o projeto usa IndexedDB, que e um
banco local do navegador e mantem os dados mesmo apos fechar a aplicacao.
O `DatabaseService` tambem contem o schema equivalente em SQL para facilitar uma
migracao para SQLite em uma versao APK.

## Como executar

```bash
npm install
ionic serve
```

Tambem e possivel executar com:

```bash
npm start
```

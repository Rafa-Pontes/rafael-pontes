# Estrutura de pastas do portfólio

Árvore de diretórios encontrados em `meu-portifolio` em 1º de dezembro de 2026. A árvore inclui pastas vazias e mostra `.git` e `node_modules` apenas no primeiro nível, pois seus conteúdos são gerenciados pelo Git e pelo npm.

```text
meu-portifolio/
├── .git/
├── .qa/
├── dist/
│   ├── assets/
│   └── docs/
├── node_modules/
├── public/
│   └── docs/
├── scripts/
└── src/
    ├── assets/
    ├── components/
    │   ├── About/
    │   ├── Experience/
    │   ├── Footer/
    │   ├── Header/
    │   ├── Hero/
    │   ├── Lab/
    │   ├── Projects/
    │   └── Skills/
    ├── data/
    ├── hooks/
    └── styles/
```

- `src/` reúne o código-fonte, os recursos visuais, os componentes, os dados, os hooks e os estilos.
- `public/` contém recursos estáticos, incluindo os documentos em `public/docs/`.
- `scripts/` contém scripts auxiliares do projeto.
- `dist/` contém a saída gerada pelo build.

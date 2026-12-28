<p align="center">
  <img src="public/logo.svg" alt="Logo do Descrevo" width="96" height="96">
</p>

<h1 align="center">Descrevo</h1>

<p align="center">Monte descrições de produtos em blocos, veja o resultado na hora e copie o HTML pronto.</p>

![Editor de blocos à esquerda e pré-visualização à direita](docs/screenshots/01-editor-e-previa.png)

## Objetivo

Muitas plataformas de e-commerce aceitam HTML na descrição do produto, mas escrever esse código à mão é lento e fácil de errar. O Descrevo permite que qualquer pessoa monte uma descrição organizada e padronizada preenchendo campos, sem precisar conhecer HTML.

A ferramenta nasceu para editar as descrições do e-commerce da Futura Climatização, na plataforma Wake, e esse é o uso atual. O gerador não depende da loja: o HTML usa apenas estilos inline e pode ser colado em qualquer plataforma que aceite esse formato na descrição. O modelo inicial traz um ar-condicionado como exemplo, que pode ser substituído por qualquer produto.

## Funcionalidades

- **Sete tipos de bloco:** título principal, título de seção, parágrafo, lista, tabela de especificações, texto com destaque e divisor.
- **Organização livre:** arraste, mova, duplique ou exclua blocos.
- **Modelo inicial:** estrutura sugerida, já preenchida com um exemplo para substituir.
- **Pré-visualização ao vivo:** exibida em um iframe isolado.
- **Cor padrão do texto:** aplicada a toda a descrição.
- **Tabelas com ou sem cabeçalho:** com títulos de coluna editáveis.
- **Cópia em um clique:** ou consulta ao código na aba "Código HTML".
- **Tema claro e escuro:** segue o sistema até você escolher no botão do topo; a escolha fica salva no navegador. A prévia permanece clara, como na loja.
- **Texto seguro:** caracteres especiais são escapados e blocos sem conteúdo ficam fora do resultado.

> O conteúdo não é salvo. Ao recarregar a página, o editor volta ao modelo inicial; copie o HTML antes de sair.

![Editor no tema escuro](docs/screenshots/05-modo-escuro.png)

## Como usar

1. Edite os blocos do modelo ou clique em **Limpar** para começar do zero.
2. Use **Adicionar bloco** para incluir novos conteúdos e reorganize como preferir.
3. Confira o resultado na pré-visualização.
4. Clique em **Copiar HTML** e cole no campo de descrição da sua plataforma, no modo de código-fonte.

## Como executar

Requisitos: Node.js 20.9 ou superior e [pnpm](https://pnpm.io/).

```bash
git clone https://github.com/jennyarch/gerador-descricao-html.git
cd gerador-descricao-html
pnpm install
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000).

| Comando | O que faz |
| --- | --- |
| `pnpm dev` | Inicia o ambiente de desenvolvimento |
| `pnpm build` | Gera a versão de produção |
| `pnpm start` | Executa a versão de produção já gerada |

## Estrutura do projeto

```text
app/
  layout.tsx                 Metadados, fontes e ícones
  page.tsx                   Página inicial, que carrega o editor
  globals.css                Estilos da interface
components/
  description-editor.tsx     Editor, blocos, pré-visualização e cópia
  theme-toggle.tsx           Botão de tema claro e escuro
  ui/button.tsx              Botão base do shadcn/ui
lib/
  html-generator.ts          Converte os blocos em HTML e escapa o texto
  theme.ts                   Aplicação do tema antes da primeira pintura
  utils.ts                   Utilitário de classes CSS
types/
  editor.ts                  Tipos dos blocos, rótulos e modelo inicial
public/                      Logo e favicon
docs/
  screenshots/               Imagens da ferramenta
  linkedin/                  Texto de divulgação
```

O fluxo é direto: o editor mantém uma lista de blocos, `generateHtml` transforma essa lista em HTML, e o mesmo resultado alimenta a prévia, a aba de código e o botão de cópia.

### Criar um novo tipo de bloco

1. Em `types/editor.ts`, adicione o tipo, o rótulo, a descrição e o valor inicial.
2. Em `lib/html-generator.ts`, defina o HTML gerado.
3. Em `components/description-editor.tsx`, crie os campos e inclua o tipo em `blockOrder`.

## Tecnologias

Next.js 16, React 19, TypeScript, Tailwind CSS 4 e Lucide. O projeto começou no [v0](https://v0.app) e usa o Vercel Analytics em produção.

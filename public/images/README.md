# Organização de imagens e arquivos estáticos

Este documento registra como as imagens e os arquivos estáticos do projeto estão organizados, para que qualquer pessoa consiga entender a estrutura sem abrir todos os arquivos.

> Os arquivos da tabela abaixo seguem os nomes sugeridos na task. Troque pelos nomes, tamanhos e dimensões reais das suas imagens.

## Estrutura de pastas

```
public/
├── assets/          # favicon, ícones e arquivos institucionais
└── images/          # imagens de conteúdo das seções do site
```

- `public/images`: imagens principais das seções (Hero, experiências, vivências etc.).
- `public/assets`: tudo o que não é imagem de conteúdo (favicon, ícones, documentos institucionais).
- Imagens temporárias ou de teste não ficam no projeto final. Se precisar delas durante o desenvolvimento, mantenha-as fora de `public/` ou apague antes de concluir.

## Regras de nomenclatura

- Letras minúsculas.
- Sem espaços (use hífen: `hero-lab.webp`).
- Nome descritivo, que indique o uso da imagem.
- Evitar nomes genéricos como `foto1.png`, `imagem2.jpg` ou `banner-final.png`.

## Tabela de imagens

| Arquivo | Seção | Tipo | Texto alternativo (`alt`) | Formato | Dimensões | Tamanho |
|---|---|---|---|---|---|---|
| `-` | - | *informativa ou decorativa* | `alt=""` | *webp ou avif* | - | - |
| `-` | - | *informativa ou decorativa* | Descrever o que a imagem mostra | *webp ou avif* | - | - |
| `-` | - | *informativa ou decorativa* | Descrever o que a imagem mostra | *webp ou avif* | - | - |
| `-` | - | *informativa ou decorativa* | Descrever o que a imagem mostra | *webp ou avif* | - | - |
| `-` | - | *informativa ou decorativa* | Descrever o que a imagem mostra | *webp ou avif* | - | - |

## Outros arquivos (`public/assets`)

| Arquivo | Uso |
|---|---|
| `favicon.svg` | Ícone da aba do navegador |

## Arquivos padrão do Vite identificados para remoção

| Arquivo | Motivo |
|---|---|
| `vite.svg` | Logo padrão do Vite, não será usado |
| `react.svg` | Imagem padrão do template, não será usada |

## Como as imagens públicas são referenciadas

O Vite serve o conteúdo da pasta `public` a partir da raiz do site. Por isso, o arquivo:

```
public/images/hero-lab.webp
```

é acessado no navegador como:

```
/images/hero-lab.webp
```

Exemplo de uso futuro, em um componente:

```html
<img src="/images/workspace.webp" alt="Descrição da imagem" />
```

## Imagens informativas e decorativas

- **Informativa:** transmite algo importante. Precisa de texto alternativo que explique o conteúdo ou a função da imagem.
- **Decorativa:** só cria ambientação visual. Recebe `alt=""` para que leitores de tela a ignorem.

Teste prático: se o conteúdo continua compreensível sem a imagem, ela é decorativa.

## Quando usar `public` e quando importar em `src`

- **`public/`**: arquivos servidos como estão, referenciados por caminho absoluto (`/images/...`). Bom para imagens que não precisam ser processadas pelo build.
- **`src/` com `import`**: o Vite processa o arquivo (gera hash no nome, otimiza, avisa se o arquivo não existir). Bom para imagens usadas diretamente em componentes.

- [Vite: Static Asset Handling](https://vite.dev/guide/assets)
- [MDN: elemento `<img>`](https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements/img)
- [W3C WAI: An alt decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/)
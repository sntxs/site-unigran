## React

React é uma biblioteca JavaScript utilizada para criar interfaces de usuário (UI). Podemos dividir uma página em partes menores, que são chamadas de componentes

*Componente React:* é uma parte da UI que pode ser criada separadamente e reutilizada em diferentes lugares do site

Exemplo:

```
function MeuBotao() {
  return <button>Meu botão</button>;
}
```

Nesse caso, "MeuBotao" é um componente que retorna um botão

*Função das props:* são informações enviadas de um componente pai para um componente filho, permitindo personalizar um componente sem precisar criar outros para cada situação

Exemplo:

```
type Props = {
  nome: string;
};

function Saudacao({ nome }: Props) {
  return <h1>Olá {nome}</h1>;
}

// USANDO:
<Saudacao nome="Enzo" />
```

Nesse caso, o componente recebe o nome por meio da prop nome e mostra uma saudação na tela



## TypeScript com JSX

*TypeScript:* é uma linguagem baseada em JavaScript que adiciona tipos ao código, ajudando a identificar erros e organizar melhor as informações

Exemplo:

```
let nome: string = "Enzo";
let idade: number = 20;
```

Nesse caso, "string" significa texto e "number" significa número

**JSX:** é uma sintaxe que permite escrever códigos parecidos com HTML dentro do JavaScript, sendo utilizada no React

**TSX:** é a utilização do JSX com TypeScript, normalmente em arquivos com extensão .tsx

Exemplo:

```
function App() {
  return <h1>Olá, mundo!</h1>;
}
```

*Diferença entre HTML e JSX:* HTML é utilizado para estruturar páginas web, enquanto JSX permite escrever estruturas parecidas com HTML dentro do código React

Algumas diferenças:
- HTML utiliza "class", enquanto JSX utiliza className
- JSX permite utilizar JavaScript dentro de {}
- No JSX, as tags precisam ser fechadas corretamente

Exemplo:

```
<div className="container">
  <h1>Meu site</h1>
</div>
```

## Tailwind CSS

Tailwind CSS é um framework CSS que permite estilizar elementos utilizando classes prontas diretamente no HTML ou JSX

*Função das classes:* servem para definir cores, tamanhos, espaçamentos, bordas e outras características visuais dos elementos

Exemplo:

```
<button className="bg-blue-500 text-white rounded-lg px-4 py-2">
  clique aqui
</button>
```

Nesse caso:
- "bg-blue-500": fundo azul
- "text-white": texto branco
- "rounded-lg": bordas arredondadas
- "px-4": espaçamento horizontal
- "py-2": espaçamento vertical

*Responsividade:* significa que uma interface consegue se adaptar a diferentes tamanhos de tela, como tablets e celulares

Exemplo:

```
<div className="text-sm md:text-lg">
  Meu texto
</div>
```

Nesse caso, o tamanho do texto muda dependendo do tamanho da tela

*Estados de interação:* são classes que mudam a aparência de um elemento quando o usuário interage com ele, como passar o mouse ou clicar

Exemplo:

```
<button className="bg-blue-500 hover:bg-blue-700">
  Meu botão
</button>
```

Nesse caso, hover:bg-blue-700 muda a cor do botão quando o mouse passa por cima



## shadcn/ui

shadcn/ui é uma coleção de componentes de interface prontos que podem ser adicionados e personalizados dentro do projeto

*Componente shadcn:* é um elemento de interface, como um botão, formulário ou menu, que já possui estrutura e estilos preparados para utilização


Exemplo:

```
import { Button } from "@/components/ui/button";

function App() {
  return <Button>clique aqui</Button>;
}
```

Nesse caso, utilizando o componente "Button" do shadcn/ui

*Diferença entre instalar uma biblioteca e adicionar um componente:* ao instalar uma biblioteca, adicionei uma dependencia ao projeto para utilizar suas funcionalidades. Já no shadcn/ui, adicionei o código-fonte do componente diretamente ao projeto, podendo modificar e personalizar como quisermos

Exemplo de comando para adicionar um botão:

```
npx shadcn@latest add button
```

*Theming (TEMAS):* é a possibilidade de personalizar a aparencia dos componentes, como cores, bordas e fundos, mantendo um padrão visual no projeto
# 🏥 Projeto Farmácia — Backend com NestJS

<br />

<div align="center">
    <img src="https://i.imgur.com/O6PILGE.png" title="source: imgur.com" /> 
</div>




<div align="center">
  <img src="https://img.shields.io/github/languages/top/jeaninny/farmacia-generation?style=flat-square" />
  <img src="https://img.shields.io/github/repo-size/jeaninny/farmacia-generation?style=flat-square" />
  <img src="https://img.shields.io/github/languages/count/jeaninny/farmacia-generation?style=flat-square" />
  <img src="https://img.shields.io/github/last-commit/jeaninny/farmacia-generation?style=flat-square" />
  <img src="https://img.shields.io/github/issues/jeaninny/farmacia-generation?style=flat-square" />
  <img src="https://img.shields.io/github/issues-pr/jeaninny/farmacia-generation?style=flat-square" />
  <img src="https://img.shields.io/badge/status-construção-yellow" alt="Status: Em Construção">

</div>

<br />


## Descrição


O **Projeto Farmácia** é uma API **backend** desenvolvida com **NestJS** que gerencia produtos, categorias e fornecedores de uma farmácia, permitindo o controle de:

- produtos
- categorias
- fornecedores

------

## Sobre esta API

A API foi desenvolvida utilizando **Node.js**, **NestJS** e **TypeScript**, seguindo princípios de:

- Arquitetura modular do NestJS
- Separação clara entre camadas (Controller, Service, Entity)
- Validação e integridade de dados
- Modelagem relacional com TypeORM

A aplicação disponibiliza endpoints para gerenciamento dos recursos:

- **Categoria**
- **Produto**
- **Fornecedor**

------

### Principais funcionalidades da API


1. Gerenciamento de categorias para classificação dos produtos
2. Criação, edição, listagem e exclusão de produtos
3. Cadastro e gerenciamento de fornecedores
4. Relacionamento entre produtos, categorias e fornecedores
5. Consulta de produtos por nome, estoque, validade e faixa de preço

------

## Diagrama de Classes

O diagrama abaixo representa a estrutura lógica das entidades da aplicação e seus relacionamentos dentro da API.

```mermaid
classDiagram

class Produto {
  id : number
  nome : string
  preco : number
  foto : string
  estoque : number
  data_validade : Date
}

class Categoria {
  id : number
  nome : string
  descricao : string
}

class Fornecedor {
  id : number
  nome : string
  cnpj : string
  telefone : string
  email : string
}

Categoria --> Produto : classifica
Produto "*" --> "*" Fornecedor : fornece
```

------

## Diagrama Entidade-Relacionamento (DER)

O DER representa como os dados estão organizados no banco relacional e como as entidades se relacionam.

```mermaid
erDiagram

tb_categorias ||--o{ tb_produtos : classifica
tb_produtos }o--o{ tb_fornecedores : fornece

tb_categorias {
  int id PK
  varchar nome
  varchar descricao
}

tb_produtos {
  int id PK
  varchar nome
  decimal preco
  varchar foto
  int estoque
  date data_validade
  int categoria_id FK
}

tb_fornecedores {
  int id PK
  varchar nome
  varchar cnpj
  varchar telefone
  varchar email
}

tb_produtos_tb_fornecedores {
  int produto_id FK
  int fornecedor_id FK
}
```

------

## Tecnologias Utilizadas

| Item               | Descrição                         |
| ------------------ | --------------------------------- |
| **Runtime**        | Node.js                           |
| **Linguagem**      | TypeScript                        |
| **Framework**      | NestJS                            |
| **Arquitetura**    | Modular + REST                    |
| **ORM**            | TypeORM                           |
| **Banco de Dados** | MySQL                             |
| **Validação**      | class-validator + class-transform |

------

## Arquitetura do Projeto

O projeto foi desenvolvido utilizando a arquitetura modular proposta pelo **NestJS**, promovendo organização, escalabilidade e facilidade de manutenção do código.

Cada domínio da aplicação é isolado em um módulo próprio, contendo suas responsabilidades bem definidas:

* **Controller** → recebe e trata requisições HTTP
* **Service** → contém as regras de negócio
* **Entity** → representa as tabelas do banco de dados
* **Repository/ORM** → comunicação com o banco (via TypeORM)

Essa separação facilita testes, evolução do sistema e reutilização de código.

---

## Estrutura de Pastas

A organização segue o padrão recomendado pelo NestJS:

```bash
📦src
 ┣ 📂categoria
 ┣ 📂produto
 ┣ 📂fornecedor
 ┣ 📜app.module.ts
 ┣ 📜main.ts
```

### Organização por módulo

Exemplo:

```bash
📦produto
 ┣ 📂controllers
 ┣ 📂services
 ┣ 📂entities
 ┗ 📜produto.module.ts
```

Esse padrão permite crescimento do sistema sem acoplamento excessivo entre funcionalidades.

---


## Validação de Dados


A aplicação utiliza:

* `class-validator`
* `class-transformer`

para garantir integridade dos dados recebidos pela API.

Exemplo conceitual:

* Campos obrigatórios são verificados automaticamente
* Tipos inválidos são rejeitados antes da regra de negócio
* Respostas de erro seguem padrão HTTP

Isso reduz erros e aumenta a confiabilidade da API.

---

## Boas Práticas Aplicadas

Durante o desenvolvimento foram aplicados conceitos utilizados em projetos reais:

* Organização modular do NestJS
* Separação entre controller e regras de negócio
* Tipagem forte com TypeScript
* Padronização REST
* Estrutura preparada para escalabilidade

---

## Diferenciais Técnicos

Este projeto demonstra competências importantes para desenvolvimento backend moderno:

✅ Construção de API REST com NestJS
✅ Arquitetura modular escalável
✅ Modelagem relacional (Categoria 1:N Produto e Produto N:N Fornecedor)
✅ Filtros avançados de produtos (estoque, validade e preço)
✅ Regras de negócio aplicadas no backend (ex: fornecedor obrigatório)
✅ Integração com banco de dados MySQL via ORM
✅ Validação automática de dados
✅ Uso profissional de TypeScript no backend

---

## Requisitos

Para executar o projeto localmente:

- Node.js 18+
- npm
- MySQL
- Insomnia

------

## Como Executar o Projeto



### Clonando o repositório

```bash
git clone https://github.com/jeaninny/farmacia-generation
cd farmacia-generation
```

------

### Instalando as dependências

```bash
npm install
```

------

### Executando a aplicação

```bash
npm run start:dev
```

A API será iniciada em:

```
http://localhost:4000
```

------


## Executando os Testes

Para rodar os testes automatizados:

```bash
npm run test
```

------

## Implementações Futuras


* Paginação de resultados
* Upload de imagens
* Controle de estoque com movimentações

------

## Contribuição

Sugestões, melhorias e pull requests são bem-vindos.

Você pode contribuir com:

- Melhorias arquiteturais
- Refatorações
- Testes automatizados
- Documentação

------

## Licença

Este projeto está sob licença **MIT** — livre para uso educacional e profissional.

------

## Autor

**Jeaninny Teixeira - Desenvolvedora FullStack**

🔗 **GitHub:** https://github.com/jeaninny

🔗 **LinkedIn:** https://www.linkedin.com/in/jeaninnyteixeira

Projeto desenvolvido para **aprendizado contínuo**, **demonstração técnica** e **portfólio profissional**.
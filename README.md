## 📘 Projeto de Certificação 2 – Postagem de Blog

### DEVstart

Este projeto faz parte do **Programa DEVstart** e corresponde ao **segundo projeto de certificação** do curso, dando continuidade direta ao aprendizado iniciado no Projeto de Certificação 1.

Aqui, o foco está em consolidar os **fundamentos do Front-end**, com ênfase na **integração entre HTML, CSS, JavaScript e consumo de API**, simulando um cenário próximo ao mundo real.

---

## 🎯 Objetivo do Projeto

Desenvolver uma página web capaz de **simular a criação de um post**, semelhante a plataformas como blogs ou redes sociais (ex.: Facebook ou LinkedIn), permitindo:

* Inserir um **título**
* Escrever um **conteúdo textual**
* Enviar esses dados para uma **API externa** via requisição `POST`
* Renderizar o conteúdo retornado diretamente na interface

O projeto demonstra, de forma prática, como funciona o fluxo completo de dados no Front-end moderno.

---

## 🧠 Conceitos Aplicados

Durante o desenvolvimento deste projeto, foram trabalhados os seguintes conceitos:

* Estruturação semântica com **HTML5**
* Estilização básica e organizada com **CSS3**
* Manipulação do DOM com **JavaScript puro**
* Uso de **eventos** (`addEventListener`)
* Prevenção de comportamento padrão de formulários (`preventDefault`)
* Criação de objetos JavaScript
* Consumo de **API REST** utilizando `fetch`
* Requisição HTTP do tipo **POST**
* Renderização dinâmica de dados na interface

---

## 🔗 API Utilizada

Para simular um ambiente real de comunicação com backend, foi utilizada a API pública:

* **JSONPlaceholder**
* Endpoint: `/posts`

Essa API permite testar requisições HTTP sem a necessidade de um backend próprio.

---

## 🗂 Estrutura do Projeto

```bash
post-simulador/
│
├── index.html
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── README.md
```

Cada arquivo possui uma responsabilidade bem definida, seguindo boas práticas de organização e legibilidade.

---

## 🚀 Funcionamento da Aplicação

1. O usuário preenche o formulário com título e conteúdo
2. Ao submeter, o JavaScript intercepta o envio
3. Os dados são organizados em um objeto
4. Uma requisição `POST` é enviada para a API
5. A resposta retornada é exibida na página

Esse fluxo simula exatamente como funcionam aplicações reais que consomem APIs.

---

## 🛠 Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (ES6+)
* Fetch API

---

## 📌 Observações Finais

Este projeto reforça a base necessária para o desenvolvimento de aplicações Front-end dinâmicas, preparando o terreno para projetos mais complexos que envolvem autenticação, bancos de dados e frameworks.

Ele representa um avanço natural em relação ao primeiro projeto do curso, evidenciando evolução técnica, lógica e estrutural.

---

✨ *Projeto desenvolvido para fins educacionais como parte do programa DEVstart.*

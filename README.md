\# 🔗 Lead Tracker — Chrome Extension



<p align="center">

&#x20; <img src="https://img.shields.io/badge/Status-Completed-success?style=for-the-badge"/>

&#x20; <img src="https://img.shields.io/badge/JavaScript-Vanilla-yellow?style=for-the-badge\&logo=javascript"/>

&#x20; <img src="https://img.shields.io/badge/Chrome-Extension-blue?style=for-the-badge\&logo=googlechrome"/>

&#x20; <img src="https://img.shields.io/badge/Storage-localStorage-orange?style=for-the-badge"/>

&#x20; <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge"/>

</p>



\---



\## 🚀 Live Preview



> This project runs as a Chrome Extension.

> To test it, load the project folder manually in Chrome using Developer Mode.



\---



\## 📸 Preview



<p align="center">

&#x20; <!-- Replace this image with a real screenshot of the project -->

&#x20; <img src="https://via.placeholder.com/800x400?text=Lead+Tracker+Chrome+Extension" alt="Lead Tracker Preview"/>

</p>



\---



\# 🇧🇷 Português



\## 📌 Sobre o projeto



O \*\*Lead Tracker\*\* é uma extensão simples para navegador desenvolvida com \*\*HTML, CSS e JavaScript puro\*\*, criada para salvar links manualmente ou capturar a aba atual do navegador.



O projeto tem como foco praticar fundamentos importantes de JavaScript, manipulação do DOM, persistência de dados no navegador e introdução ao desenvolvimento de extensões para Chrome.



\---



\## 🚀 Funcionalidades



\* Salvar links digitados manualmente

\* Capturar e salvar a URL da aba atual

\* Renderizar os leads salvos como links clicáveis

\* Abrir links salvos em uma nova aba

\* Persistir dados usando `localStorage`

\* Recuperar leads salvos ao recarregar a extensão

\* Remover todos os leads com duplo clique no botão de exclusão

\* Criar dinamicamente o botão de salvar aba com JavaScript



\---



\## 🧠 Conceitos aplicados



\* Manipulação do DOM

\* Eventos com `addEventListener`

\* Arrays

\* Funções com parâmetros

\* Template literals

\* Renderização dinâmica de listas

\* `localStorage`

\* `JSON.stringify()`

\* `JSON.parse()`

\* Truthy/Falsy

\* `createElement()`

\* `insertBefore()`

\* Chrome Extensions API

\* Captura da aba ativa com `chrome.tabs.query()`



\---



\## 🛠️ Tecnologias utilizadas



\* HTML5

\* CSS3

\* JavaScript

\* Chrome Extensions API

\* Local Storage



\---



\## 📁 Estrutura do projeto



```bash

/project

&#x20;├── index.html

&#x20;├── styles.css

&#x20;├── scripts.js

&#x20;├── manifest.json

&#x20;└── icon.png

```



\---



\## ⚙️ Como executar o projeto



1\. Clone ou baixe este repositório:



```bash

git clone https://github.com/your-username/lead-tracker.git

```



2\. Abra o Google Chrome.



3\. Acesse:



```text

chrome://extensions/

```



4\. Ative o \*\*Modo do desenvolvedor\*\*.



5\. Clique em \*\*Carregar sem compactação\*\*.



6\. Selecione a pasta do projeto.



7\. Clique no ícone da extensão para usar o Lead Tracker.



\---



\## 🎯 Objetivo do projeto



Este projeto foi desenvolvido para consolidar conceitos fundamentais de JavaScript e entender como uma aplicação pode:



\* capturar dados do usuário;

\* armazenar informações localmente;

\* renderizar conteúdo dinamicamente;

\* interagir com APIs do navegador;

\* funcionar como uma extensão real do Chrome.



\---



\## 📈 Evolução técnica



Durante o desenvolvimento, o projeto evoluiu de uma lista simples renderizada no DOM para uma extensão com persistência de dados e captura da aba atual.



Foram aplicados conceitos como:



\* separação entre dados e interface;

\* renderização baseada em array;

\* uso do `localStorage` como camada de persistência;

\* conversão entre array e string com JSON;

\* criação dinâmica de elementos;

\* controle de eventos em elementos criados via JavaScript.



\---



\## ⚠️ Melhorias futuras



\* Adicionar validação para evitar campos vazios

\* Evitar links duplicados

\* Criar feedback visual ao salvar ou excluir leads

\* Adicionar botão para remover leads individualmente

\* Melhorar a responsividade da interface

\* Refatorar a renderização usando `createElement()` em vez de `innerHTML`

\* Separar melhor responsabilidades em funções menores



\---



\# 🇺🇸 English



\## 📌 About the project



\*\*Lead Tracker\*\* is a simple browser extension built with \*\*HTML, CSS, and Vanilla JavaScript\*\*, designed to save links manually or capture the current browser tab.



The project focuses on practicing important JavaScript fundamentals, DOM manipulation, browser storage, and an introduction to Chrome Extension development.



\---



\## 🚀 Features



\* Save manually typed links

\* Capture and save the current browser tab URL

\* Render saved leads as clickable links

\* Open saved links in a new tab

\* Persist data using `localStorage`

\* Restore saved leads when the extension reloads

\* Delete all saved leads with a double click

\* Dynamically create the “Save Tab” button using JavaScript



\---



\## 🧠 Concepts applied



\* DOM manipulation

\* Event handling with `addEventListener`

\* Arrays

\* Functions with parameters

\* Template literals

\* Dynamic list rendering

\* `localStorage`

\* `JSON.stringify()`

\* `JSON.parse()`

\* Truthy/Falsy values

\* `createElement()`

\* `insertBefore()`

\* Chrome Extensions API

\* Active tab capture with `chrome.tabs.query()`



\---



\## 🛠️ Technologies used



\* HTML5

\* CSS3

\* JavaScript

\* Chrome Extensions API

\* Local Storage



\---



\## 📁 Project structure



```bash

/project

&#x20;├── index.html

&#x20;├── styles.css

&#x20;├── scripts.js

&#x20;├── manifest.json

&#x20;└── icon.png

```



\---



\## ⚙️ How to run the project



1\. Clone or download this repository:



```bash

git clone https://github.com/your-username/lead-tracker.git

```



2\. Open Google Chrome.



3\. Go to:



```text

chrome://extensions/

```



4\. Enable \*\*Developer Mode\*\*.



5\. Click \*\*Load unpacked\*\*.



6\. Select the project folder.



7\. Click the extension icon to use Lead Tracker.



\---



\## 🎯 Project purpose



This project was created to strengthen JavaScript fundamentals and understand how an application can:



\* capture user input;

\* store information locally;

\* render content dynamically;

\* interact with browser APIs;

\* work as a real Chrome extension.



\---



\## 📈 Technical evolution



During development, the project evolved from a simple DOM-rendered list into a browser extension with data persistence and active tab capture.



Concepts applied include:



\* separation between data and UI;

\* array-based rendering;

\* `localStorage` as a persistence layer;

\* JSON conversion between arrays and strings;

\* dynamic element creation;

\* event handling on JavaScript-created elements.



\---



\## ⚠️ Future improvements



\* Add validation to prevent empty inputs

\* Prevent duplicate links

\* Add visual feedback when saving or deleting leads

\* Add option to delete individual leads

\* Improve responsive layout

\* Refactor rendering using `createElement()` instead of `innerHTML`

\* Split responsibilities into smaller functions



\---



\## 📄 License



MIT License



Copyright (c) 2026



Permission is hereby granted, free of charge, to any person obtaining a copy

of this software and associated documentation files (the “Software”), to deal

in the Software without restriction, including without limitation the rights

to use, copy, modify, merge, publish, distribute, sublicense, and/or sell

copies of the Software, and to permit persons to whom the Software is

furnished to do so, subject to the following conditions:



The above copyright notice and this permission notice shall be included in

all copies or substantial portions of the Software.



THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR

IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,

FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE

AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER

LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,

OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN

THE SOFTWARE.



\---



\## 👨‍💻 Author



Developed as part of a JavaScript learning journey focused on front-end development, DOM manipulation, and practical browser-based applications.




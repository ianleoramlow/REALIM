let produtos = [
    {
        nome: "Pão Francês",
        empresa: "Padaria Pão Quentinho",
        validade: "15/08/2025",
        preco: "R$ 2,50 (500g)",
        infoNutricional: "Carboidratos: 50g | Proteínas: 7g | Gorduras: 2g",
        imagem: "https://guiadacozinha.com.br/wp-content/uploads/2018/10/paofrancesfolhado.jpg"
    },
    {
        nome: "Maçã Gala",
        empresa: "Mercado Bom Preço",
        validade: "18/08/2025",
        preco: "R$ 3,99 (1kg)",
        infoNutricional: "Carboidratos: 14g | Proteínas: 0,3g | Gorduras: 0,2g",
        imagem: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
    },
    {
        nome: "Arroz Branco",
        empresa: "Supermercado Bom Sabor",
        validade: "10/12/2025",
        preco: "R$ 18,90 (5kg)",
        infoNutricional: "Carboidratos: 78g | Proteínas: 6g | Gorduras: 0,4g",
        imagem: "https://giassi.vtexassets.com/arquivos/ids/2760108/Arroz-Branco-Tipo-1-Tio-Urbano-Selecao-Especial-Pacote-5kg.jpg?v=638627606683230000"
    },
    {
        nome: "Feijão Carioca",
        empresa: "Empório da Vovó",
        validade: "05/11/2025",
        preco: "R$ 8,50 (1kg)",
        infoNutricional: "Carboidratos: 60g | Proteínas: 21g | Gorduras: 1,3g",
        imagem: "https://www.camil.com.br/wp-content/uploads/sites/12/2020/06/mkp-feijao-carioca-1kg-removebg-preview.png"
    }
];

// Exibir produtos
function mostrarProdutos() {
    const conteudo = document.getElementById("conteudo");
    conteudo.innerHTML = `<h2>Produtos Disponíveis</h2><div id="produtos-container"></div>`;
    const container = document.getElementById("produtos-container");

    produtos.forEach(produto => {
        const card = document.createElement("div");
        card.className = "produto-card";
        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <div class="produto-info">
                <h3>${produto.nome}</h3>
                <p><strong>Empresa:</strong> ${produto.empresa}</p>
                <p><strong>Validade:</strong> ${produto.validade}</p>
                <p><strong>Preço:</strong> ${produto.preco}</p>
                <p><strong>Info Nutricional:</strong> ${produto.infoNutricional}</p>
                <button>Comprar</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Cadastro
function mostrarCadastro() {
    document.getElementById("conteudo").innerHTML = `
        <h2>Cadastrar Produto</h2>
        <form onsubmit="cadastrarProduto(event)">
            <input type="text" id="nome" placeholder="Nome do Produto" required>
            <input type="text" id="empresa" placeholder="Empresa" required>
            <input type="date" id="validade" required>
            <input type="text" id="preco" placeholder="Preço" required>
            <textarea id="info" placeholder="Informação Nutricional" required></textarea>
            <input type="url" id="imagem" placeholder="URL da Imagem" required>
            <button type="submit">Cadastrar</button>
        </form>
    `;
}

function cadastrarProduto(e) {
    e.preventDefault();
    const novoProduto = {
        nome: document.getElementById("nome").value,
        empresa: document.getElementById("empresa").value,
        validade: document.getElementById("validade").value.split("-").reverse().join("/"),
        preco: document.getElementById("preco").value,
        infoNutricional: document.getElementById("info").value,
        imagem: document.getElementById("imagem").value
    };
    produtos.push(novoProduto);
    alert("Produto cadastrado com sucesso!");
    mostrarGerenciar();
}

// Gerenciar produtos
function mostrarGerenciar() {
    let html = `<h2>Gerenciar Produtos</h2>
        <table>
            <tr>
                <th>Nome</th>
                <th>Empresa</th>
                <th>Validade</th>
                <th>Preço</th>
                <th>Ações</th>
            </tr>
    `;

    produtos.forEach((p, index) => {
        html += `
            <tr>
                <td>${p.nome}</td>
                <td>${p.empresa}</td>
                <td>${p.validade}</td>
                <td>${p.preco}</td>
                <td>
                    <button class="btn-editar" onclick="editarProduto(${index})">Editar</button>
                    <button class="btn-excluir" onclick="excluirProduto(${index})">Excluir</button>
                </td>
            </tr>
        `;
    });

    html += "</table>";
    document.getElementById("conteudo").innerHTML = html;
}

function excluirProduto(index) {
    if (confirm("Deseja realmente excluir este produto?")) {
        produtos.splice(index, 1);
        mostrarGerenciar();
    }
}

function editarProduto(index) {
    const p = produtos[index];
    document.getElementById("conteudo").innerHTML = `
        <h2>Editar Produto</h2>
        <form onsubmit="salvarEdicao(event, ${index})">
            <input type="text" id="nome" value="${p.nome}" required>
            <input type="text" id="empresa" value="${p.empresa}" required>
            <input type="text" id="validade" value="${p.validade}" required>
            <input type="text" id="preco" value="${p.preco}" required>
            <textarea id="info" required>${p.infoNutricional}</textarea>
            <input type="url" id="imagem" value="${p.imagem}" required>
            <button type="submit">Salvar Alterações</button>
        </form>
    `;
}

function salvarEdicao(e, index) {
    e.preventDefault();
    produtos[index] = {
        nome: document.getElementById("nome").value,
        empresa: document.getElementById("empresa").value,
        validade: document.getElementById("validade").value,
        preco: document.getElementById("preco").value,
        infoNutricional: document.getElementById("info").value,
        imagem: document.getElementById("imagem").value
    };
    alert("Produto atualizado!");
    mostrarGerenciar();
}

// Contato
function mostrarContato() {
    document.getElementById("conteudo").innerHTML = `
        <h2>Contato</h2>
        <p>Instagram: <a href="https://www.instagram.com/arturramlow/" target="_blank">@arturramlow</a></p>
    `;
}

// Sobre
function mostrarSobre() {
    document.getElementById("conteudo").innerHTML = `
        <h2>Sobre o REALIM</h2>
        <p>O REALIM conecta empresas do setor alimentício a consumidores, oferecendo produtos próximos da validade ou com pequenas imperfeições por preços mais acessíveis, ajudando a reduzir o desperdício de alimentos.</p>
    `;
}

// Controle de páginas
function mostrarPagina(pagina) {
    if (pagina === "inicio") mostrarProdutos();
    if (pagina === "cadastro") mostrarCadastro();
    if (pagina === "gerenciar") mostrarGerenciar();
    if (pagina === "contato") mostrarContato();
    if (pagina === "sobre") mostrarSobre();
}

mostrarProdutos();

const categoriasPermitidas = ["Ornamentais", "Temperos", "Horta"];

let produtos = [
  { id: 1, nome: "Muda ornamental pequena", categoria: "Ornamentais", ambiente: "Interno", preco: 20, desconto: 10 },
  { id: 2, nome: "Muda ornamental grande", categoria: "Ornamentais", ambiente: "Externo", preco: 40, desconto: 25 },
  { id: 3, nome: "Manjericão em vaso", categoria: "Temperos", ambiente: "Externo", preco: 12, desconto: 0 },
  { id: 4, nome: "Kit de sementes", categoria: "Horta", ambiente: "Externo", preco: 16, desconto: 50 }
];
let proximoId = 5;
let idEmEdicao = null;
let idParaExcluir = null;

const formulario = document.getElementById("formulario-produto");
const campoNome = document.getElementById("campo-nome");
const campoCategoria = document.getElementById("campo-categoria");
const campoAmbiente = document.getElementById("campo-ambiente");
const campoPreco = document.getElementById("campo-preco");
const campoDesconto = document.getElementById("campo-desconto");
const campoBusca = document.getElementById("campo-busca");
const filtroCategoria = document.getElementById("filtro-categoria");
const listaProdutos = document.getElementById("lista-produtos");
const avisoVazio = document.getElementById("aviso-vazio");
const areaAviso = document.getElementById("area-aviso");
const areaFormulario = document.getElementById("area-formulario");
const botaoAlternar = document.getElementById("botao-alternar-formulario");
const botaoSalvar = document.getElementById("botao-salvar");
const botaoCancelarEdicao = document.getElementById("botao-cancelar-edicao");
const indicadorEdicao = document.getElementById("indicador-edicao");
const tituloFormulario = document.getElementById("titulo-formulario");
const modalExclusao = document.getElementById("modal-exclusao");
const modalNomeProduto = document.getElementById("modal-nome-produto");
const botaoConfirmarExclusao = document.getElementById("botao-confirmar-exclusao");

// ---------- Mensagens e erros ----------

function mostrarAviso(texto, tipo) {
  areaAviso.replaceChildren();
  const aviso = document.createElement("div");
  aviso.className = "alert alert-" + tipo;
  aviso.setAttribute("role", "alert");
  aviso.textContent = texto;
  areaAviso.append(aviso);
}

function mostrarErro(campo, idErro, mensagem) {
  campo.classList.add("is-invalid");
  document.getElementById(idErro).textContent = mensagem;
}

function limparErros() {
  const campos = [campoNome, campoCategoria, campoAmbiente, campoPreco, campoDesconto];
  for (const campo of campos) {
    campo.classList.remove("is-invalid");
  }
  const erros = ["erro-nome", "erro-categoria", "erro-ambiente", "erro-preco", "erro-desconto"];
  for (const idErro of erros) {
    document.getElementById(idErro).textContent = "";
  }
}

// ---------- Leitura e validação ----------

function lerNumero(campo) {
  const texto = campo.value.trim();
  if (texto === "") {
    return NaN;
  }
  return Number(texto);
}

function validarFormulario() {
  limparErros();
  let valido = true;
  let primeiroInvalido = null;

  const nome = campoNome.value.trim();
  const categoria = campoCategoria.value;
  const ambiente = campoAmbiente.value.trim();
  const preco = lerNumero(campoPreco);
  const desconto = lerNumero(campoDesconto);

  if (nome.length < 2) {
    mostrarErro(campoNome, "erro-nome", "Informe o nome com pelo menos 2 caracteres.");
    valido = false;
    primeiroInvalido = primeiroInvalido || campoNome;
  }
  if (!categoriasPermitidas.includes(categoria)) {
    mostrarErro(campoCategoria, "erro-categoria", "Escolha uma categoria.");
    valido = false;
    primeiroInvalido = primeiroInvalido || campoCategoria;
  }
  if (ambiente.length < 2) {
    mostrarErro(campoAmbiente, "erro-ambiente", "Informe o ambiente com pelo menos 2 caracteres.");
    valido = false;
    primeiroInvalido = primeiroInvalido || campoAmbiente;
  }
  if (!Number.isFinite(preco) || preco < 0) {
    mostrarErro(campoPreco, "erro-preco", "Informe um preço maior ou igual a zero.");
    valido = false;
    primeiroInvalido = primeiroInvalido || campoPreco;
  }
  if (!Number.isFinite(desconto) || desconto < 0 || desconto > 100) {
    mostrarErro(campoDesconto, "erro-desconto", "Informe um desconto de 0 a 100.");
    valido = false;
    primeiroInvalido = primeiroInvalido || campoDesconto;
  }

  if (!valido) {
    primeiroInvalido.focus();
    return null;
  }
  return { nome: nome, categoria: categoria, ambiente: ambiente, preco: preco, desconto: desconto };
}

// ---------- Busca e filtro ----------

function obterProdutosFiltrados() {
  const termo = campoBusca.value.trim().toLowerCase();
  const categoria = filtroCategoria.value;
  return produtos.filter(function (produto) {
    const nomeCombina = produto.nome.toLowerCase().includes(termo);
    const categoriaCombina = categoria === "" || produto.categoria === categoria;
    return nomeCombina && categoriaCombina;
  });
}

// ---------- Renderização ----------

function criarLinhaCard(rotulo, valor) {
  const linha = document.createElement("p");
  linha.className = "card-text mb-1";
  const negrito = document.createElement("strong");
  negrito.textContent = rotulo + ": ";
  const texto = document.createElement("span");
  texto.textContent = valor;
  linha.append(negrito, texto);
  return linha;
}

function criarCard(produto) {
  const coluna = document.createElement("div");
  coluna.className = "col";
  const card = document.createElement("div");
  card.className = "card h-100";
  const corpo = document.createElement("div");
  corpo.className = "card-body";

  const titulo = document.createElement("h3");
  titulo.className = "card-title h5";
  titulo.textContent = produto.nome;

  const precoOriginal = document.createElement("p");
  precoOriginal.className = "mb-1";
  const spanOriginal = document.createElement("span");
  spanOriginal.className = "preco-original";
  spanOriginal.textContent = formatarMoeda(produto.preco);
  precoOriginal.append("Preço original: ", spanOriginal);

  const precoFinal = document.createElement("p");
  precoFinal.className = "preco-final mb-3";
  precoFinal.textContent = "Preço final: " + formatarMoeda(calcularPrecoFinal(produto.preco, produto.desconto));

  const botoes = document.createElement("div");
  botoes.className = "d-flex gap-2";
  const botaoEditar = document.createElement("button");
  botaoEditar.type = "button";
  botaoEditar.className = "btn btn-outline-success btn-sm";
  botaoEditar.textContent = "Editar";
  botaoEditar.addEventListener("click", function () {
    iniciarEdicao(produto.id);
  });
  const botaoExcluir = document.createElement("button");
  botaoExcluir.type = "button";
  botaoExcluir.className = "btn btn-outline-danger btn-sm";
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.addEventListener("click", function () {
    abrirModalExclusao(produto.id);
  });
  botoes.append(botaoEditar, botaoExcluir);

  corpo.append(
    titulo,
    criarLinhaCard("Categoria", produto.categoria),
    criarLinhaCard("Ambiente indicado", produto.ambiente),
    precoOriginal,
    criarLinhaCard("Desconto", produto.desconto + "%"),
    precoFinal,
    botoes
  );
  card.append(corpo);
  coluna.append(card);
  return coluna;
}

function atualizarContadores(exibidos) {
  const ornamentais = produtos.filter(function (p) {
    return p.categoria === "Ornamentais";
  });
  document.getElementById("contador-total").textContent = "Total cadastrado: " + produtos.length;
  document.getElementById("contador-exibidos").textContent = "Exibidos: " + exibidos;
  document.getElementById("contador-ornamentais").textContent = "Produtos ornamentais: " + ornamentais.length;
}

function atualizarCatalogo() {
  const filtrados = obterProdutosFiltrados();
  listaProdutos.replaceChildren();
  for (const produto of filtrados) {
    listaProdutos.append(criarCard(produto));
  }
  if (filtrados.length === 0) {
    if (produtos.length === 0) {
      avisoVazio.textContent = "O catálogo está vazio. Cadastre o primeiro produto.";
    } else {
      avisoVazio.textContent = "Nenhum produto encontrado.";
    }
    avisoVazio.classList.remove("d-none");
  } else {
    avisoVazio.classList.add("d-none");
  }
  atualizarContadores(filtrados.length);
}

// ---------- Cadastro e edição ----------

function entrarModoCadastro() {
  idEmEdicao = null;
  formulario.reset();
  limparErros();
  areaFormulario.classList.remove("modo-edicao");
  indicadorEdicao.classList.add("d-none");
  botaoCancelarEdicao.classList.add("d-none");
  botaoSalvar.textContent = "Cadastrar produto";
  tituloFormulario.textContent = "Cadastrar produto";
}

function iniciarEdicao(id) {
  let produtoEscolhido = null;
  for (const produto of produtos) {
    if (produto.id === id) {
      produtoEscolhido = produto;
    }
  }
  if (produtoEscolhido === null) {
    return;
  }
  idEmEdicao = id;
  campoNome.value = produtoEscolhido.nome;
  campoCategoria.value = produtoEscolhido.categoria;
  campoAmbiente.value = produtoEscolhido.ambiente;
  campoPreco.value = produtoEscolhido.preco;
  campoDesconto.value = produtoEscolhido.desconto;
  limparErros();
  areaAviso.replaceChildren();
  areaFormulario.classList.remove("d-none");
  botaoAlternar.textContent = "Ocultar formulário";
  botaoAlternar.setAttribute("aria-expanded", "true");
  areaFormulario.classList.add("modo-edicao");
  indicadorEdicao.classList.remove("d-none");
  botaoCancelarEdicao.classList.remove("d-none");
  botaoSalvar.textContent = "Salvar alterações";
  tituloFormulario.textContent = "Editar produto";
  areaFormulario.scrollIntoView({ behavior: "smooth" });
  campoNome.focus();
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const dados = validarFormulario();
  if (dados === null) {
    return;
  }
  if (idEmEdicao !== null) {
    for (const produto of produtos) {
      if (produto.id === idEmEdicao) {
        produto.nome = dados.nome;
        produto.categoria = dados.categoria;
        produto.ambiente = dados.ambiente;
        produto.preco = dados.preco;
        produto.desconto = dados.desconto;
      }
    }
    entrarModoCadastro();
    mostrarAviso("Produto atualizado com sucesso.", "success");
  } else {
    produtos.push({
      id: proximoId,
      nome: dados.nome,
      categoria: dados.categoria,
      ambiente: dados.ambiente,
      preco: dados.preco,
      desconto: dados.desconto
    });
    proximoId = proximoId + 1;
    formulario.reset();
    mostrarAviso("Produto cadastrado com sucesso.", "success");
  }
  atualizarCatalogo();
  campoNome.focus();
});

botaoCancelarEdicao.addEventListener("click", function () {
  entrarModoCadastro();
  mostrarAviso("Edição cancelada. Nada foi alterado.", "warning");
});

botaoAlternar.addEventListener("click", function () {
  areaFormulario.classList.toggle("d-none");
  const oculto = areaFormulario.classList.contains("d-none");
  botaoAlternar.textContent = oculto ? "Mostrar formulário" : "Ocultar formulário";
  botaoAlternar.setAttribute("aria-expanded", oculto ? "false" : "true");
});

// ---------- Exclusão ----------

function abrirModalExclusao(id) {
  for (const produto of produtos) {
    if (produto.id === id) {
      idParaExcluir = id;
      modalNomeProduto.textContent = produto.nome;
    }
  }
  bootstrap.Modal.getOrCreateInstance(modalExclusao).show();
}

botaoConfirmarExclusao.addEventListener("click", function () {
  produtos = produtos.filter(function (produto) {
    return produto.id !== idParaExcluir;
  });
  if (idEmEdicao === idParaExcluir) {
    entrarModoCadastro();
  }
  idParaExcluir = null;
  bootstrap.Modal.getOrCreateInstance(modalExclusao).hide();
  mostrarAviso("Produto excluído com sucesso.", "success");
  atualizarCatalogo();
});

// ---------- Busca e filtra ----------

campoBusca.addEventListener("input", atualizarCatalogo);
filtroCategoria.addEventListener("change", atualizarCatalogo);

atualizarCatalogo();
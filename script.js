const categoriasPermitidas = ["Brinquedos", "Alimentação", "Acessórios"];

// array com os produtos, começa com os 4 da ficha (ids 1 a 4)
let produtos = [
  { id: 1, nome: "Bola de borracha", categoria: "Brinquedos", especie: "Cães", preco: 20, desconto: 10 },
  { id: 2, nome: "Bola com guizo", categoria: "Brinquedos", especie: "Gatos", preco: 16, desconto: 25 },
  { id: 3, nome: "Ração para adultos", categoria: "Alimentação", especie: "Cães", preco: 80, desconto: 5 },
  { id: 4, nome: "Coleira ajustável", categoria: "Acessórios", especie: "Cães", preco: 30, desconto: 0 }
];
// o próximo cadastro é o id 5, e esse número só aumenta (não repete id)
let proximoId = 5;
// guarda o id do produto que tá sendo editado (null = tô cadastrando)
let idEmEdicao = null;
// guarda o id do produto que vai ser excluído no modal
let idParaExcluir = null;

const formulario = document.getElementById("formulario-produto");
const campoNome = document.getElementById("campo-nome");
const campoCategoria = document.getElementById("campo-categoria");
const campoEspecie = document.getElementById("campo-especie");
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

// põe a classe is-invalid no campo e escreve o erro do lado dele
function mostrarErro(campo, idErro, mensagem) {
  campo.classList.add("is-invalid");
  document.getElementById(idErro).textContent = mensagem;
}

// tira o vermelho e as mensagens de erro dos campos
function limparErros() {
  const campos = [campoNome, campoCategoria, campoEspecie, campoPreco, campoDesconto];
  for (const campo of campos) {
    campo.classList.remove("is-invalid");
  }
  const erros = ["erro-nome", "erro-categoria", "erro-especie", "erro-preco", "erro-desconto"];
  for (const idErro of erros) {
    document.getElementById(idErro).textContent = "";
  }
}

// ---------- Leitura e validação ----------

// se o campo tá vazio devolve NaN, pra não virar zero
function lerNumero(campo) {
  const texto = campo.value.trim();
  if (texto === "") {
    return NaN;
  }
  return Number(texto);
}

// confere todos os campos antes de cadastrar; se tiver erro devolve null e não cadastra
function validarFormulario() {
  limparErros();
  let valido = true;
  let primeiroInvalido = null;

  const nome = campoNome.value.trim();
  const categoria = campoCategoria.value;
  const especie = campoEspecie.value.trim();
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
  if (especie.length < 2) {
    mostrarErro(campoEspecie, "erro-especie", "Informe a espécie com pelo menos 2 caracteres.");
    valido = false;
    primeiroInvalido = primeiroInvalido || campoEspecie;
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
  return { nome: nome, categoria: categoria, especie: especie, preco: preco, desconto: desconto };
}

// ---------- Busca e filtro ----------

// busca e categoria juntas. o filter cria um array novo e o original não muda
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

// monta o card de um produto com createElement, textContent e append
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
    criarLinhaCard("Espécie indicada", produto.especie),
    precoOriginal,
    criarLinhaCard("Desconto", produto.desconto + "%"),
    precoFinal,
    botoes
  );
  card.append(corpo);
  coluna.append(card);
  return coluna;
}

// total e brinquedos contam o array todo, só o exibidos usa a lista filtrada
function atualizarContadores(exibidos) {
  const brinquedos = produtos.filter(function (p) {
    return p.categoria === "Brinquedos";
  });
  document.getElementById("contador-total").textContent = "Total cadastrado: " + produtos.length;
  document.getElementById("contador-exibidos").textContent = "Exibidos: " + exibidos;
  document.getElementById("contador-brinquedos").textContent = "Brinquedos disponíveis: " + brinquedos.length;
}

// limpa a lista uma vez (replaceChildren) e monta de novo, por isso não duplica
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

// volta o formulário pro modo de cadastro (limpa tudo)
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

// preenche o formulário com o produto escolhido e entra no modo de edição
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
  campoEspecie.value = produtoEscolhido.especie;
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

// quando envia o formulário: valida e depois cadastra ou salva a edição
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const dados = validarFormulario();
  if (dados === null) {
    return;
  }
  // tá editando: muda só o produto com esse id
  if (idEmEdicao !== null) {
    for (const produto of produtos) {
      if (produto.id === idEmEdicao) {
        produto.nome = dados.nome;
        produto.categoria = dados.categoria;
        produto.especie = dados.especie;
        produto.preco = dados.preco;
        produto.desconto = dados.desconto;
      }
    }
    entrarModoCadastro();
    mostrarAviso("Produto atualizado com sucesso.", "success");
  } else {
    // tá cadastrando: coloca o produto novo no array
    produtos.push({
      id: proximoId,
      nome: dados.nome,
      categoria: dados.categoria,
      especie: dados.especie,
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

// cancelar edição: sai do modo de edição sem mudar o produto
botaoCancelarEdicao.addEventListener("click", function () {
  entrarModoCadastro();
  mostrarAviso("Edição cancelada. Nada foi alterado.", "warning");
});

// mostra/oculta o formulário com a classe d-none (o que foi digitado fica lá)
botaoAlternar.addEventListener("click", function () {
  areaFormulario.classList.toggle("d-none");
  const oculto = areaFormulario.classList.contains("d-none");
  botaoAlternar.textContent = oculto ? "Mostrar formulário" : "Ocultar formulário";
  botaoAlternar.setAttribute("aria-expanded", oculto ? "false" : "true");
});

// ---------- Exclusão ----------

// abre o modal do bootstrap mostrando o nome do produto
function abrirModalExclusao(id) {
  for (const produto of produtos) {
    if (produto.id === id) {
      idParaExcluir = id;
      modalNomeProduto.textContent = produto.nome;
    }
  }
  bootstrap.Modal.getOrCreateInstance(modalExclusao).show();
}

// confirmou: tira só o produto desse id usando filter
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

// ---------- Busca e filtro ----------

// busca atualiza enquanto digita (input) e o filtro quando muda (change)
campoBusca.addEventListener("input", atualizarCatalogo);
filtroCategoria.addEventListener("change", atualizarCatalogo);

// mostra os produtos iniciais quando a página abre
atualizarCatalogo();
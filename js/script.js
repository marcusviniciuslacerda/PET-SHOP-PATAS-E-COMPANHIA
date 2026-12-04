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
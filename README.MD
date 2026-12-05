# Viveiro Verde Perto — Catálogo dinâmico

**Repositório:** https://github.com/marcusviniciuslacerda/viveiro-verde-perto

**Integrantes:** MARCUS VINICIUS e JOÃO VITOR

## Objetivo e como abrir
Catálogo de página única para um viveiro: cadastrar, editar, excluir, buscar e filtrar produtos.
Para abrir, basta abrir o arquivo `index.html` no navegador.

## Funcionalidades
Cadastro com validação (erros junto aos campos), edição pelo ID com cancelamento, exclusão com modal,
busca por nome (evento `input`) combinada com filtro de categoria (evento `change`),
cálculo do preço final, contadores (total, exibidos e ornamentais) e botão para ocultar/mostrar o formulário.

## Recursos do Bootstrap
Navbar recolhível, container e grid, formulários, buttons, cards, alerts e modal.

## Campo específico e contador
- Campo: **Ambiente indicado** (propriedade `ambiente`).
- Contador: **Produtos ornamentais: N** (conta a categoria Ornamentais no array completo).

## Limitações conhecidas
Sem persistência: ao atualizar a página, os dados voltam aos quatro registros iniciais.

## Bootstrap
Carregado por **CDN** (jsDelivr, versão 5.3.3); depende de internet.

## Tabela de testes
| Caso | Ação | Resultado esperado | Resultado observado |
|---|---|---|---|
| 1 | Abrir o sistema | 4 cards; total 4; exibidos 4; contador 2; aviso oculto | |
| 2 | Enviar formulário vazio | Mensagens nos campos; nenhum cadastro | |
| 3 | Preço −1 e desconto 101 | Dois erros junto aos campos; dados mantidos | |
| 4 | Preço 0 e desconto 0; depois desconto 100 | Aceitos; com 100%, final R$ 0,00 | |
| 5 | Preço 240, desconto 25, categoria Temperos ou Horta | ID 5; final R$ 180,00; total 5; contador 2 | |
| 6 | Buscar "  MUDA  " | Aparecem as duas mudas ornamentais | |
| 7 | Busca "MUDA" + categoria Temperos | Nenhum card; "Nenhum produto encontrado." | |
| 8 | Limpar busca e voltar para Todas | Lista completa, sem duplicados | |
| 9 | Digitar nome, ocultar e reabrir formulário | Texto continua no campo | |
| 10 | Editar produto inicial e salvar | Modo de edição; mesmo ID e mesma quantidade | |
| 11 | Editar, mudar nome e Cancelar edição | Dados originais mantidos | |
| 12 | Excluir: cancelar, depois confirmar | Cancelar mantém; confirmar remove só aquele ID | |
| 13 | Dois produtos com mesmo nome; editar um e excluir o outro | Cada ação afeta só o ID escolhido | |
| 14 | Com busca ativa, mudar categoria de um ornamental; excluir produto em edição | Contador diminui em 1; edição termina e form limpa | |
| 15 | Excluir todos e cadastrar outro | Total 0, exibidos 0, contador 0, aviso visível; novo ID maior que todos | |
| 16 | Testar em 375 px e 1280 px, teclado, navbar e modal | Legível, acessível, sem rolagem horizontal | |

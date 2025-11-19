import { db } from "./firebase.js";
import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const select = document.getElementById("produtoSelect");
const lista = document.getElementById("listaItens");
const totalCompra = document.getElementById("totalCompra");
const totalEconomia = document.getElementById("totalEconomia");

const btnAdicionar = document.getElementById("btnAdicionar");
const btnLimpar = document.getElementById("btnLimpar");

let produtosFirestore = [];
let carrinho = [];

// ===============================
// Buscar produtos do Firebase
// ===============================
async function carregarProdutosFirebase() {
  const snap = await getDocs(collection(db, "produtos"));
  produtosFirestore = snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ===============================
// Preencher opções do select
// ===============================
async function carregarOpcoes() {
  await carregarProdutosFirebase();

  select.innerHTML = `<option value="">Selecione um produto</option>`;

  produtosFirestore.forEach((p, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = p.nome;
    select.appendChild(opt);
  });
}

// ===============================
// Atualizar lista do simulador
// ===============================
function atualizarTela() {
  lista.innerHTML = "";

  let total = 0;
  let economia = 0;

  carrinho.forEach((item, index) => {
    const precoPromocional =
      item.promocao > 0
        ? item.preco - (item.preco * item.promocao / 100)
        : item.preco;

    const economizadoPorUnidade = item.preco - precoPromocional;

    const totalItem = precoPromocional * item.qtd;
    const economiaItem = economizadoPorUnidade * item.qtd;

    total += totalItem;
    economia += economiaItem;

    const div = document.createElement("div");
    div.classList.add("item-simulador");

    div.innerHTML = `
      <p>${item.nome} — R$ ${precoPromocional.toFixed(2)}</p>

      <div class="qtd-box">
        <button class="qtd-btn" onclick="alterarQtd(${index}, -1)">-</button>
        <span class="qtd">${item.qtd}</span>
        <button class="qtd-btn" onclick="alterarQtd(${index}, 1)">+</button>
      </div>

      <button class="btnExcluir" onclick="remover(${index})">Remover</button>
    `;

    lista.appendChild(div);
  });

  totalCompra.textContent = total.toFixed(2);
  totalEconomia.textContent = economia.toFixed(2);
}

// ===============================
// Alterar quantidade
// ===============================
window.alterarQtd = function (i, delta) {
  carrinho[i].qtd += delta;

  if (carrinho[i].qtd <= 0) {
    carrinho.splice(i, 1);
  }

  atualizarTela();
};

// ===============================
// Adicionar item
// ===============================
btnAdicionar.addEventListener("click", () => {
  const index = select.value;
  if (index === "") return alert("Selecione um produto!");

  const produtoEscolhido = produtosFirestore[index];

  // Verifica se o produto já está no carrinho
  const existente = carrinho.find(i => i.id === produtoEscolhido.id);

  if (existente) {
    existente.qtd++;
  } else {
    carrinho.push({ ...produtoEscolhido, qtd: 1 });
  }

  atualizarTela();
});

// ===============================
// Remover item
// ===============================
window.remover = function (i) {
  carrinho.splice(i, 1);
  atualizarTela();
};

// ===============================
// Limpar tudo
// ===============================
btnLimpar.addEventListener("click", () => {
  carrinho = [];
  atualizarTela();
});

// ===============================
// Inicialização
// ===============================
await carregarOpcoes();
atualizarTela();



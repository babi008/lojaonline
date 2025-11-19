// admin.js — CRUD COMPLETO COM BASE64
import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("formProduto");
const listaProdutosEl = document.getElementById("listaProdutos");

let editandoId = null;

// =======================================
// Converter imagem em Base64
// =======================================
function converterBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// =======================================
// SALVAR / EDITAR PRODUTO
// =======================================
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = nomeProduto.value;
  const preco = Number(precoProduto.value);
  const promocao = Number(promoProduto.value);
  const estoque = Number(estoqueProduto.value);

  // 🔥 CORREÇÃO: o id correto no HTML é "colecao"
  const colecao = document.getElementById("colecao").value;

  const tamanhos = [...document.querySelectorAll("input[name='tam']:checked")]
    .map(t => t.value);

  let fotoBase64 = null;

  // Se enviou uma imagem, converte para Base64
  if (fotoProduto.files[0]) {
    fotoBase64 = await converterBase64(fotoProduto.files[0]);
  }

  const dados = {
    nome,
    preco,
    promocao,
    estoque,
    colecao,
    tamanhos
  };

  // Se for cadastrar ou enviou nova imagem, salva a foto
  if (fotoBase64) {
    dados.foto = fotoBase64;
  }

  // EDITAR
  if (editandoId) {
    await updateDoc(doc(db, "produtos", editandoId), dados);
    alert("Produto atualizado com sucesso!");
    editandoId = null;
  }

  // CADASTRAR
  else {
    await addDoc(collection(db, "produtos"), dados);
    alert("Produto cadastrado com sucesso!");
  }

  form.reset();
  carregarProdutos();
});

// =======================================
// LISTAR PRODUTOS NO ADMIN
// =======================================
async function carregarProdutos() {
  const snap = await getDocs(collection(db, "produtos"));

  listaProdutosEl.innerHTML = "";

  snap.forEach(docSnap => {
    const p = docSnap.data();
    const id = docSnap.id;

    listaProdutosEl.innerHTML += `
      <div class="card-admin">

        <img src="${p.foto || 'img/no-image.png'}" class="miniatura">

        <h3>${p.nome}</h3>
        <p><strong>R$ ${p.preco.toFixed(2)}</strong></p>
        <p>Promoção: ${p.promocao}%</p>
        <p>Estoque: ${p.estoque}</p>
        <p>Coleção: ${p.colecao}</p>
        <p>Tamanhos: ${p.tamanhos?.join(", ")}</p>

        <button class="btn-edit" onclick="editarProduto('${id}')">Editar</button>
        <button class="btn-del" onclick="excluirProduto('${id}')">Excluir</button>
      </div>
    `;
  });
}

// =======================================
// EXCLUIR PRODUTO
// =======================================
window.excluirProduto = async function (id) {
  if (!confirm("Tem certeza que deseja excluir?")) return;

  await deleteDoc(doc(db, "produtos", id));
  alert("Produto removido!");
  carregarProdutos();
};

// =======================================
// EDITAR PRODUTO
// =======================================
window.editarProduto = async function (id) {
  editandoId = id;

  const snap = await getDocs(collection(db, "produtos"));
  const dados = snap.docs.find(d => d.id === id).data();

  nomeProduto.value = dados.nome;
  precoProduto.value = dados.preco;
  promoProduto.value = dados.promocao;
  estoqueProduto.value = dados.estoque;

  // 🔥 CORREÇÃO AQUI TAMBÉM
  document.getElementById("colecao").value = dados.colecao;

  document.querySelectorAll("input[name='tam']").forEach(c => {
    c.checked = dados.tamanhos.includes(c.value);
  });

  window.scrollTo(0, 0);
};

carregarProdutos();





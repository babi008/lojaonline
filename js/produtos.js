import { db } from "./firebase.js";
import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const grid = document.getElementById("produtos-grid");
const filterPromo = document.getElementById("filterPromo");

// ===============================
// Buscar produtos do Firestore
// ===============================
async function getProducts() {
  const snap = await getDocs(collection(db, "produtos"));

  return snap.docs.map(d => {
    const data = d.data();

    return {
      id: d.id,
      nome: data.nome || "",
      preco: Number(data.preco) || 0,
      promocao: Number(data.promocao) || 0,
      estoque: Number(data.estoque) || 0,
      foto: data.foto || "img/no-image.png"
    };
  });
}

// ===============================
// Mostrar produtos na tela
// ===============================
async function mostrarProdutos() {
  const produtos = await getProducts();
  grid.innerHTML = "";

  produtos.forEach((p) => {

    // Aplicar filtro
    if (filterPromo.checked && p.promocao <= 0) return;

    // Cálculo do desconto
    const precoFinal =
      p.promocao > 0
        ? p.preco - (p.preco * p.promocao / 100)
        : p.preco;

    grid.innerHTML += `
      <div class="card-produto">

        ${p.promocao > 0 ? `<span class="selo">Promoção ${p.promocao}%</span>` : ""}

        <img src="${p.foto}" class="produto-img">

        <h3>${p.nome}</h3>

        <p>De: R$ ${p.preco.toFixed(2)}</p>
        <p><strong>Por: R$ ${precoFinal.toFixed(2)}</strong></p>

        ${p.estoque <= 3 ? "<p class='estoqueBaixo'>⚠ Últimas unidades!</p>" : ""}
      </div>
    `;
  });
}

filterPromo.addEventListener("change", mostrarProdutos);
mostrarProdutos();


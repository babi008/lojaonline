// Salvar produtos no localStorage
function saveProducts(products) {
  localStorage.setItem("produtos", JSON.stringify(products));
}

// Buscar produtos do localStorage
function getProducts() {
  return JSON.parse(localStorage.getItem("produtos")) || [];
}

// Cálculo do preço com promoção
function calcPromo(price, promoPercent) {
  if (!promoPercent || promoPercent <= 0) return price;
  return price - (price * promoPercent / 100);
}

// Verificar login
function checkAuth() {
  if (localStorage.getItem("auth") !== "true") {
    window.location.href = "login.html";
  }
}

// Logout
function logout() {
  localStorage.removeItem("auth");
  window.location.href = "login.html";
}

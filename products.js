function getProducts() {
  return JSON.parse(localStorage.getItem("products") || "[]");
}

function renderProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  const products = getProducts();
  products.forEach((product, index) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <strong>📦 ${product.name}</strong><br>
      💰 السعر: ${product.price}<br>
      📍 المكان: ${product.location}<br>
      🟢 الحالة: ${product.status}<br>
      <button onclick="deleteProduct(${index})">🗑 حذف</button>
    `;
    list.appendChild(div);
  });
}

function addProduct() {
  const name = document.getElementById("productName").value.trim();
  const price = document.getElementById("productPrice").value.trim();
  const location = document.getElementById("productLocation").value.trim();
  const status = document.getElementById("productStatus").value;

  if (!name || !price || !location) {
    return alert("يرجى ملء جميع الخانات");
  }

  const products = getProducts();
  products.push({ name, price, location, status });
  localStorage.setItem("products", JSON.stringify(products));

  // إفراغ الحقول بعد الإضافة
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productLocation").value = "";
  document.getElementById("productStatus").value = "متوفر";

  renderProducts();
}

function deleteProduct(index) {
  const products = getProducts();
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts();
}

// عرض المنتجات عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", renderProducts);

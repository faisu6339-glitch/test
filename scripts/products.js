// All products categorized
const products = {
  men: [
    { name: "Adidas Running Shoes", img: "../img/background.png", price: "$99", rating: 4 },
    { name: "Classic Denim Jacket", img: "../img/background.png", price: "$75", rating: 3 },
    { name: "Luxury Smart Watch", img: "../img/background.png", price: "$149", rating: 5 },
    { name: "Casual Cotton T-Shirt", img: "../img/background.png", price: "$35", rating: 4 }
  ],
  women: [
    { name: "Floral Summer Dress", img: "../img/background.png", price: "$79", rating: 5 },
    { name: "Elegant Handbag", img: "../img/background.png", price: "$120", rating: 4 },
    { name: "Classic Heels", img: "../img/background.png", price: "$89", rating: 4 },
    { name: "Casual Blouse", img: "../img/background.png", price: "$49", rating: 3 }
  ],
    kids: [
    { name: "Floral Summer Dress", img: "../img/background.png", price: "$79", rating: 5 },
    { name: "Elegant Handbag", img: "../img/background.png", price: "$120", rating: 4 },
    { name: "Classic Heels", img: "../img/background.png", price: "$89", rating: 4 },
    { name: "Casual Blouse", img: "../img/background.png", price: "$49", rating: 3 }
  ]
};

// Generic function to render any category
function renderProducts(category) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  if (!products[category]) return;

  products[category].forEach(product => {
    const card = document.createElement("div");
    card.classList.add("card1");

    const stars = "★".repeat(product.rating) + "☆".repeat(5 - product.rating);

    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}" />
      <h2>${product.name}</h2>
      <div class="rating">${stars}</div>
      <div class="price"><span>${product.price}</span></div>
      <button class="buy-btn" onclick="openModal('${product.name}', '${product.img}', '${product.price}')">Buy Now</button>
    `;

    container.appendChild(card);
  });
}

// Modal functions
function openModal(title, imgSrc, price) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalImg").src = imgSrc;
  document.getElementById("modalPrice").textContent = price;
  document.getElementById("productModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("productModal").style.display = "none";
}

window.onclick = function(event) {
  const modal = document.getElementById("productModal");
  if (event.target === modal) closeModal();
};

const products = [
  { id: 1, name: "Red Dress", price: 899, category: "women", img: "https://i.pinimg.com/736x/c0/92/44/c09244ccc22bfb8378b71ed13f945279.jpg" },
  { id: 2, name: "Men’s Casual Shirt", price: 1299, category: "men", img: "https://i.pinimg.com/originals/f9/91/15/f9911592713969fd3a49070d7d76b361.jpg" },
  { id: 3, name: "Kids T-shirt", price: 499, category: "kids", img: "https://tse2.mm.bing.net/th/id/OIP.wc5laWz2QabHs-_32gm4zwHaFX?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 4, name: "Sneakers", price: 1999, category: "shoes", img: "https://tse4.mm.bing.net/th/id/OIP.Z57_OYu0irWCNa3jmb3kkQHaEo?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 5, name: "Leather Handbag", price: 2599, category: "accessories", img: "https://tse3.mm.bing.net/th/id/OIP.YBzxeFlOxzuL8ukeHgVEHwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 6, name: "Smart Watch", price: 1499, category: "accessories", img: "https://m.media-amazon.com/images/I/612KJCoKyTL._SL1500_.jpg" },
  { id: 7, name: "Formal Shoes", price: 2899, category: "shoes", img: "https://tse2.mm.bing.net/th/id/OIP.ciuXVeH9oFTwVYqajs13eAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 8, name: "Women’s Kurti", price: 999, category: "women", img: "https://tse3.mm.bing.net/th/id/OIP.sJ0d6D1m5PplbPw-ZhlmnAAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  {id: 9, name: "Earrings", price: 299, category: "accessories", img: "https://tse1.mm.bing.net/th/id/OIP.b8zlAZXdEykodoz8is61JwHaJM?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"}
];

let cart = [];
const productList = document.getElementById("product-list");
const searchBox = document.getElementById("search");
const cartCount = document.getElementById("cartCount");

function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  cartCount.textContent = cart.length;
  alert(`${product.name} added to cart!`);
}

function applyFilters() {
  const priceFilter = document.getElementById("priceFilter").value;
  let filtered = products;

  if (priceFilter === "low") filtered = products.filter(p => p.price < 1000);
  else if (priceFilter === "mid") filtered = products.filter(p => p.price >= 1000 && p.price <= 2000);
  else if (priceFilter === "high") filtered = products.filter(p => p.price > 2000);

  displayProducts(filtered);
}

function showCategory(cat) {
  const filtered = products.filter(p => p.category === cat);
  displayProducts(filtered);
}

searchBox.addEventListener("input", () => {
  const value = searchBox.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(value));
  displayProducts(filtered);
});

// Initial load
displayProducts(products);

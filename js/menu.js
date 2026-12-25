// ---------- Data ----------
// عدّل أسماء الصور لتطابق الصور الموجودة في مجلد images/ في الـ Starter
const menuItems = [
  { id: 1, name: "Americano",     category: "coffee", description: "Hot water over a bold espresso shot.", price: 3.50, image: "images/menu-americano.svg" },
  { id: 2, name: "Espresso",      category: "coffee", description: "Strong and rich single shot.",         price: 3.00, image: "images/menu-espresso.svg" },
  { id: 3, name: "Latte",         category: "coffee", description: "Smooth espresso with steamed milk.",   price: 4.75, image: "images/menu-latte.svg" },
  { id: 4, name: "Mocha",         category: "coffee", description: "Espresso with chocolate and milk.",    price: 5.00, image: "images/menu-mocha.svg" },
  { id: 5, name: "Cookie",        category: "bakery", description: "Freshly baked chocolate chip cookie.", price: 2.50, image: "images/menu-cookie.svg" },
  { id: 6, name: "Lemon Cookie",  category: "bakery", description: "Soft cookie with a zesty lemon glaze.",price: 2.75, image: "images/menu-lemon-cookie.svg" }
];

// ---------- State ----------
let selectedCategory = "all";
let favorites = []; // array of item ids (current visit only)

// ---------- Elements ----------
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuGrid = document.getElementById("menuGrid");
const noResults = document.getElementById("noResults");
const favList = document.getElementById("favList");
const favCount = document.getElementById("favCount");
const favEmpty = document.getElementById("favEmpty");
const favMessage = document.getElementById("favMessage");

// ---------- Menu ----------
function getFilteredItems() {
  const query = searchInput.value.trim().toLowerCase();
  return menuItems.filter(function (item) {
    const matchesName = item.name.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesName && matchesCategory;
  });
}

function createCard(item) {
  const card = document.createElement("article");
  card.className = "card menu-card";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.name;

  const title = document.createElement("h3");
  title.textContent = item.name;

  const desc = document.createElement("p");
  desc.textContent = item.description;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = "$" + item.price.toFixed(2);

  const btn = document.createElement("button");
  btn.className = "btn primary";
  btn.textContent = "♥ Add to favorites";
  btn.addEventListener("click", function () {
    addFavorite(item.id);
  });

  card.append(img, title, desc, price, btn);
  return card;
}

function renderMenu() {
  const items = getFilteredItems();
  menuGrid.innerHTML = "";
  items.forEach(function (item) {
    menuGrid.appendChild(createCard(item));
  });
  noResults.hidden = items.length !== 0;
}

// ---------- Favorites ----------
function addFavorite(id) {
  const item = menuItems.find(function (i) { return i.id === id; });
  if (favorites.includes(id)) {
    favMessage.textContent = item.name + " is already in your favorites.";
    favMessage.hidden = false;
    return;
  }
  favorites.push(id);
  favMessage.hidden = true;
  renderFavorites();
}

function removeFavorite(id) {
  favorites = favorites.filter(function (favId) { return favId !== id; });
  favMessage.hidden = true;
  renderFavorites();
}

function renderFavorites() {
  favList.innerHTML = "";
  favorites.forEach(function (id) {
    const item = menuItems.find(function (i) { return i.id === id; });

    const li = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = item.name + " - $" + item.price.toFixed(2);

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn remove";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      removeFavorite(id);
    });

    li.append(label, removeBtn);
    favList.appendChild(li);
  });
  favCount.textContent = favorites.length;
  favEmpty.hidden = favorites.length !== 0;
}

// ---------- Events ----------
searchInput.addEventListener("input", renderMenu);

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectedCategory = button.dataset.category;
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    renderMenu();
  });
});

// ---------- Init ----------
renderMenu();
renderFavorites();

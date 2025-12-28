const MENU = [
  { id: "b1", name: "Classic Burger", price: 28, category: "Burgers", img: "images/burger.jpg" },
  { id: "b2", name: "Chicken Burger", price: 26, category: "Burgers", img: "images/burger.jpg" },
  { id: "p1", name: "Margherita Pizza", price: 32, category: "Pizza", img: "images/pizza.jpg" },
  { id: "p2", name: "Pepperoni Pizza", price: 36, category: "Pizza", img: "images/pizza.jpg" },
  { id: "s1", name: "Caesar Salad", price: 22, category: "Salads", img: "images/salad.jpg" },
  { id: "d1", name: "Lemon Mint", price: 12, category: "Drinks", img: "images/hero.jpg" },
];

function $(id){ return document.getElementById(id); }

function renderMenu(){
  const grid = $("menuGrid");
  if(!grid) return;

  const q = ($("q")?.value || "").toLowerCase();
  const cat = $("cat")?.value || "All";

  const items = MENU.filter(it => {
    const okQ = it.name.toLowerCase().includes(q);
    const okC = cat === "All" || it.category === cat;
    return okQ && okC;
  });

  grid.innerHTML = items.map(it => `
    <div class="menuCard glass">
      <div class="menuImg" style="background-image:url('${it.img}')"></div>
      <div class="menuBody">
        <div class="rowBetween">
          <div style="font-weight:900">${it.name}</div>
          <div class="price">${it.price}₪</div>
        </div>
        <div class="muted small">${it.category}</div>
      </div>
    </div>
  `).join("");
}

document.addEventListener("input", (e) => {
  if(e.target?.id === "q" || e.target?.id === "cat") renderMenu();
});

document.addEventListener("DOMContentLoaded", () => {
  renderMenu();

  const reserveForm = $("reserveForm");
  if(reserveForm){
    reserveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(reserveForm).entries());
      localStorage.setItem("reservation_last", JSON.stringify(data));
      $("reserveMsg").textContent = "✅ Reservation saved locally (localStorage).";
      reserveForm.reset();
    });
  }

  const contactForm = $("contactForm");
  if(contactForm){
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      $("contactMsg").textContent = "✅ Message sent (demo).";
      contactForm.reset();
    });
  }
});
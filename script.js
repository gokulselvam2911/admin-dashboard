// Inventory Data
let inventory = [
  // Construction Materials
  { item: "Blue Metals", inbound: 200, outbound: 80, onhand: 120, reorder: 100 },
  { item: "Steel Rods", inbound: 90, outbound: 40, onhand: 50, reorder: 80 },
  { item: "Cement", inbound: 400, outbound: 100, onhand: 300, reorder: 200 },
  { item: "Bricks", inbound: 100, outbound: 60, onhand: 40, reorder: 60 },
  { item: "Wood Planks", inbound: 250, outbound: 50, onhand: 200, reorder: 150 },

  // Packaging Materials
  { item: "Cardboard Boxes", inbound: 500, outbound: 450, onhand: 50, reorder: 100 },
  { item: "Plastic Wrap", inbound: 300, outbound: 260, onhand: 40, reorder: 80 },
  { item: "Wooden Pallets", inbound: 120, outbound: 40, onhand: 80, reorder: 50 },

  // Consumables
  { item: "Diesel Fuel", inbound: 2000, outbound: 1800, onhand: 200, reorder: 500 },
  { item: "Lubricant Oil", inbound: 300, outbound: 250, onhand: 50, reorder: 100 },
  { item: "Safety Gloves", inbound: 600, outbound: 580, onhand: 20, reorder: 50 },
  { item: "Helmets", inbound: 150, outbound: 120, onhand: 30, reorder: 40 },

  // Finished Goods (example if factory → warehouse)
  { item: "Paint Cans", inbound: 400, outbound: 380, onhand: 20, reorder: 50 },
  { item: "Concrete Slabs", inbound: 80, outbound: 50, onhand: 30, reorder: 40 },
  { item: "Steel Sheets", inbound: 220, outbound: 150, onhand: 70, reorder: 100 }
];


// Render Inventory Table
function renderInventory(data) {
  const tbody = document.querySelector(".inventory-table tbody");
  tbody.innerHTML = "";
  data.forEach(i => {
    const status = i.onhand < i.reorder ? "⚠️ Low" : "✅ OK";
    tbody.innerHTML += `
      <tr>
        <td>${i.item}</td>
        <td>${i.inbound}</td>
        <td>${i.outbound}</td>
        <td>${i.onhand}</td>
        <td>${i.reorder}</td>
        <td>${status}</td>
      </tr>
    `;
  });
}

// Update KPI Cards
function updateKPI() {
  const totalStock = inventory.reduce((sum, i) => sum + i.onhand, 0);
  const lowStock = inventory.filter(i => i.onhand < i.reorder).length;
  const shipments = 3; // dummy
  const onTime = 92; // dummy %

  document.getElementById("stockValue").textContent = `Stock Value: ${totalStock}`;
  document.getElementById("lowStock").textContent = `Low Stock: ${lowStock}`;
  document.getElementById("activeShipments").textContent = `Active Shipments: ${shipments}`;
  document.getElementById("onTime").textContent = `On-Time %: ${onTime}%`;

  // Alerts
  const alerts = document.getElementById("alerts");
  alerts.innerHTML = "";
  inventory.forEach(i => {
    if (i.onhand < i.reorder) {
      alerts.innerHTML += `<li>⚠️ ${i.item} below reorder point</li>`;
    }
  });
}

// Search Filter
const searchEl = document.getElementById("search");
if (searchEl) {
  searchEl.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = inventory.filter(i => i.item.toLowerCase().includes(term));
    renderInventory(filtered);
  });
}

// Sidebar behavior (hybrid: collapsed icons-only → expand on hover; toggle for manual-open)
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleSidebar");

// Toggle manual-open on click (useful for touch/mobile)
toggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  // If on mobile, toggle manual-open (expand)
  sidebar.classList.toggle("manual-open");
});
// Desktop pin toggle
toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("pinned");
  document.querySelector(".main").style.marginLeft =
    sidebar.classList.contains("pinned") ? "220px" : "70px";
});

// Clicking outside sidebar will close manual-open on mobile
document.addEventListener("click", (e) => {
  if (!sidebar.contains(e.target) && sidebar.classList.contains("manual-open")) {
    sidebar.classList.remove("manual-open");
  }
});

// Active link highlight
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    // close manual-open on small screens after click
    if (window.innerWidth < 768 && sidebar.classList.contains("manual-open")) {
      sidebar.classList.remove("manual-open");
    }
  });
});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeToggle.innerHTML = document.body.classList.contains("light")
      ? '<span class="material-icons">light_mode</span>'
      : '<span class="material-icons">dark_mode</span>';
  });
}


// Init
renderInventory(inventory);
updateKPI();

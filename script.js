const grid = document.getElementById("grid");
const empty = document.getElementById("empty");

const chips = document.querySelectorAll(".chip");
const searchInput = document.getElementById("searchInput");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");

/* ---------------------------
   LOCAL JSON IMAGES
---------------------------- */
const images = [
  { id: "1", title: "Forest Morning", cat: "nature", src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80" },
  { id: "2", title: "Ocean Waves", cat: "nature", src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=80" },
  { id: "3", title: "Mountain View", cat: "nature", src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80" },

  { id: "4", title: "City Nights", cat: "city", src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80" },
  { id: "5", title: "Downtown Street", cat: "city", src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1400&q=80" },
  { id: "6", title: "Modern Skyline", cat: "city", src: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1400&q=80" },

  { id: "7", title: "Golden Retriever", cat: "animals", src: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1400&q=80" },
  { id: "8", title: "Cat Closeup", cat: "animals", src: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1400&q=80" },
  { id: "9", title: "Horse Run", cat: "animals", src: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1400&q=80" },

  { id: "10", title: "Portrait Smile", cat: "people", src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80" },
  { id: "11", title: "Street Fashion", cat: "people", src: "https://images.unsplash.com/photo-1524503033411-fbccc7f9e9dc?auto=format&fit=crop&w=1400&q=80" },
  { id: "12", title: "Creative Workspace", cat: "people", src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80" },
];

let activeCat = "all";
let query = "";

/* ---------------------------
   FILTER + SEARCH EVENTS
---------------------------- */
chips.forEach(chip => {
  chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeCat = chip.dataset.cat;
    render();
  });
});

searchInput.addEventListener("input", () => {
  query = searchInput.value.trim().toLowerCase();
  render();
});

/* ---------------------------
   RENDER
---------------------------- */
function render() {
  grid.innerHTML = "";

  let filtered = [...images];

  if (activeCat !== "all") {
    filtered = filtered.filter(img => img.cat === activeCat);
  }

  if (query) {
    filtered = filtered.filter(img => img.title.toLowerCase().includes(query));
  }

  if (!filtered.length) {
    empty.classList.remove("hidden");
    return;
  } else {
    empty.classList.add("hidden");
  }

  filtered.forEach(img => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${img.src}" alt="${escapeHtml(img.title)}" />
      <div class="info">
        <h3>${escapeHtml(img.title)}</h3>
        <p>${img.cat.toUpperCase()}</p>
      </div>
    `;

    card.addEventListener("click", () => openModal(img));

    grid.appendChild(card);
  });
}

/* ---------------------------
   MODAL PREVIEW
---------------------------- */
function openModal(img) {
  modalImg.src = img.src;
  modalTitle.textContent = img.title;
  modalMeta.textContent = img.cat.toUpperCase();
  modal.classList.remove("hidden");
}

function closePreview() {
  modal.classList.add("hidden");
}

closeModal.addEventListener("click", closePreview);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closePreview();
});

// ESC key close
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePreview();
});

/* ---------------------------
   HELPERS
---------------------------- */
function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[m]));
}

/* INIT */
render();

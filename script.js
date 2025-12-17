const destinations = [
    {
      name: "Santorini",
      type: "Beach",
      description: "White houses, blue sea and sunsets.",
      image: "images/santorini.jpg"
    },
    {
      name: "Paris",
      type: "City",
      description: "Romantic city full of art and culture.",
      image: "images/paris.jpg"
    },
    {
      name: "Swiss Alps",
      type: "Nature",
      description: "Mountains, snow and breathtaking views.",
      image: "images/alps.jpg"
    }
  ];
  
  
  const container = document.getElementById("cardsContainer");
  const searchInput = document.getElementById("searchInput");
  const filterButtons = document.querySelectorAll(".filters button");
  
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const closeModal = document.getElementById("closeModal");
  
  let currentType = "all";
  
  // RENDER
  function renderCards(data) {
    container.innerHTML = "";
    data.forEach(dest => {
      const card = document.createElement("div");
      card.className = "card";
  
      card.innerHTML = `
        <img src="${dest.image}" />
        <div class="card-content">
          <h3>${dest.name}</h3>
          <p>${dest.type}</p>
          <span class="like">♥</span>
        </div>
      `;
  
      // MODAL OPEN
      card.addEventListener("click", (e) => {
        if (e.target.classList.contains("like")) return;
        modalTitle.innerText = dest.name;
        modalDescription.innerText = dest.description;
        modal.classList.remove("hidden");
      });
  
      // LIKE
      card.querySelector(".like").addEventListener("click", (e) => {
        e.stopPropagation();
        e.target.classList.toggle("active");
      });
  
      container.appendChild(card);
    });
  }
  
  // SEARCH
  searchInput.addEventListener("input", () => {
    applyFilters();
  });
  
  // FILTER
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector(".active").classList.remove("active");
      btn.classList.add("active");
      currentType = btn.dataset.type;
      applyFilters();
    });
  });
  
  // APPLY FILTERS
  function applyFilters() {
    const search = searchInput.value.toLowerCase();
    let filtered = destinations.filter(dest =>
      dest.name.toLowerCase().includes(search)
    );
  
    if (currentType !== "all") {
      filtered = filtered.filter(dest => dest.type === currentType);
    }
  
    renderCards(filtered);
  }
  
  // CLOSE MODAL
  closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
  });
  
  // INIT
  renderCards(destinations);
  
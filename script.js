const postsData = [
  { id: 1, title: "Latest Tech Trends", category: "Tech", description: "Exploring AI and blockchain.", date: "2025-08-20", image: "https://via.placeholder.com/300x200?text=Tech" },
  { id: 2, title: "Top 10 Travel Destinations", category: "Travel", description: "Must-visit places worldwide.", date: "2025-07-15", image: "https://via.placeholder.com/300x200?text=Travel" },
  { id: 3, title: "Healthy Food Recipes", category: "Food", description: "Delicious and healthy meals.", date: "2025-06-10", image: "https://via.placeholder.com/300x200?text=Food" },
  { id: 4, title: "Future of Programming", category: "Tech", description: "Where coding is heading.", date: "2025-05-05", image: "https://via.placeholder.com/300x200?text=Tech" },
  { id: 5, title: "Backpacking in Europe", category: "Travel", description: "Adventures in Europe.", date: "2025-04-01", image: "https://via.placeholder.com/300x200?text=Travel" },
  { id: 6, title: "Quick & Easy Snacks", category: "Food", description: "Simple recipes for busy people.", date: "2025-03-22", image: "https://via.placeholder.com/300x200?text=Food" },
];

let currentCategory = "All";
let searchQuery = "";
let currentPage = 1;
const postsPerPage = 3;

function displayPosts() {
  const container = document.getElementById("postsContainer");
  container.innerHTML = "";

  let filtered = postsData.filter(post => {
    const matchCategory = currentCategory === "All" || post.category === currentCategory;
    const matchSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const start = (currentPage - 1) * postsPerPage;
  const paginated = filtered.slice(start, start + postsPerPage);

  if (paginated.length === 0) {
    container.innerHTML = "<p style='grid-column:1/-1;text-align:center;'>No posts found.</p>";
  }

  paginated.forEach(post => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
     
      <div class="card-content">
        <h2>${post.title}</h2>
        <p>${post.description}</p>
        <small>${post.date}</small>
      </div>
    `;
    container.appendChild(card);
  });

  displayPagination(filtered.length);
}

function displayPagination(totalPosts) {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";
  const totalPages = Math.ceil(totalPosts / postsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.classList.add("active");
    btn.onclick = () => {
      currentPage = i;
      displayPosts();
    };
    pagination.appendChild(btn);
  }
}

function filterPosts(category) {
  currentCategory = category;
  currentPage = 1;
  displayPosts();
}

function searchPosts() {
  searchQuery = document.getElementById("searchInput").value;
  currentPage = 1;
  displayPosts();
}

displayPosts();

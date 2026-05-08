const photos = ["assets/photos/photo-01.jpg", "assets/photos/photo-02.jpg", "assets/photos/photo-03.jpg", "assets/photos/photo-04.jpg", "assets/photos/photo-05.jpg", "assets/photos/photo-06.jpg", "assets/photos/photo-07.jpg", "assets/photos/photo-08.jpg", "assets/photos/photo-09.jpg", "assets/photos/photo-10.jpg", "assets/photos/photo-11.jpg", "assets/photos/photo-12.jpg", "assets/photos/photo-13.jpg", "assets/photos/photo-14.jpg", "assets/photos/photo-15.jpg", "assets/photos/photo-16.jpg"];

let polaroids = photos.map((src, index) => ({
  id: index + 1,
  src,
  title: "",
  rotate: [-5, 4, -2, 5, 2, -4, 3, -5, 5, 3, -3, 4, -2, 4, -5, 2][index % 16]
}));

let feed = [
  {
    id: 1,
    type: "free",
    author: "Катя",
    title: "Свободна 12 мая с 18:00",
    text: "Могу встретиться вечером, пишите!",
    photo: photos[4],
    likes: 3
  },
  {
    id: 2,
    type: "place",
    author: "Лиза",
    title: "Хочу в старинную церковь",
    text: "Давно не были, давайте соберёмся компанией.",
    photo: photos[5],
    likes: 5
  },
  {
    id: 3,
    type: "place",
    author: "Маша",
    title: "Поездка к морю",
    text: "На день, с пледом, едой и фотографиями.",
    photo: photos[12],
    likes: 7
  }
];

const photoSelect = document.getElementById("photoSelect");
const polaroidGrid = document.getElementById("polaroidGrid");
const feedEl = document.getElementById("feed");

function initSelect() {
  photos.forEach((photo, index) => {
    const option = document.createElement("option");
    option.value = photo;
    option.textContent = `Фото ${index + 1}`;
    photoSelect.appendChild(option);
  });
}

function renderPolaroids() {
  polaroidGrid.innerHTML = "";
  polaroids.forEach((item) => {
    const card = document.createElement("article");
    card.className = "polaroid";
    card.style.transform = `rotate(${item.rotate}deg)`;

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = "фото";

    const input = document.createElement("input");
    input.placeholder = "название...";
    input.value = item.title;
    input.addEventListener("input", (event) => {
      item.title = event.target.value;
    });

    card.appendChild(img);
    card.appendChild(input);
    polaroidGrid.appendChild(card);
  });
  updateStats();
}

function renderFeed() {
  feedEl.innerHTML = "";
  feed.forEach((item) => {
    const row = document.createElement("article");
    row.className = "feed-item";

    row.innerHTML = `
      <img src="${item.photo}" alt="фото друга">
      <div class="feed-content">
        <div class="feed-meta">
          <strong>${item.author} · ${item.type === "free" ? "свободное время" : "место"}</strong>
          <span>сегодня</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
      <div class="feed-actions">♡ ${item.likes} · 💬 · ↗</div>
    `;
    feedEl.appendChild(row);
  });
  updateStats();
}

function updateStats() {
  document.getElementById("photoCount").textContent = polaroids.length;
  document.getElementById("freeCount").textContent = feed.filter((item) => item.type === "free").length;
  document.getElementById("ideaCount").textContent = feed.filter((item) => item.type === "place").length;
}

document.getElementById("photoForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("photoTitle").value.trim();
  polaroids.push({
    id: Date.now(),
    src: photoSelect.value,
    title,
    rotate: Math.floor(Math.random() * 10) - 5
  });
  document.getElementById("photoTitle").value = "";
  renderPolaroids();
  setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }), 100);
});

document.getElementById("freeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const author = document.getElementById("nameFree").value.trim();
  const title = document.getElementById("timeFree").value.trim();
  const text = document.getElementById("commentFree").value.trim() || "Без комментария, но человек свободен.";
  if (!author || !title) return;

  feed.unshift({
    id: Date.now(),
    type: "free",
    author,
    title,
    text,
    photo: photos[Math.floor(Math.random() * photos.length)],
    likes: 0
  });

  document.getElementById("timeFree").value = "";
  document.getElementById("commentFree").value = "";
  renderFeed();
});

document.getElementById("placeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const author = document.getElementById("nameFree").value.trim() || "Друг";
  const place = document.getElementById("placeName").value.trim();
  const date = document.getElementById("placeDate").value.trim();
  const comment = document.getElementById("placeComment").value.trim();
  if (!place) return;

  feed.unshift({
    id: Date.now(),
    type: "place",
    author,
    title: place,
    text: date ? `${date} — ${comment || "надо сходить"}` : comment || "Надо сходить.",
    photo: photos[Math.floor(Math.random() * photos.length)],
    likes: 0
  });

  document.getElementById("placeName").value = "";
  document.getElementById("placeDate").value = "";
  document.getElementById("placeComment").value = "";
  renderFeed();
});

initSelect();
renderPolaroids();
renderFeed();

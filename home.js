const featuredIds = [1, 24, 16];
const featuredGrid = document.getElementById('featuredGrid');

for (let i = 0; i < products.length; i++) {
  const item = products[i];

  if (featuredIds.includes(item.id)) {
    featuredGrid.innerHTML += `
      <article class="featured-card">
        <img src="${item.image}" alt="${item.title}">
        <div class="featured-body">
          <h3>${item.title}</h3>
          <span>${item.price}</span>
        </div>
      </article>
    `;
  }
}

const roomCounts = document.querySelectorAll('.room-count');

roomCounts.forEach(span => {
  const room = span.dataset.room;
  let count = 0;

  for (let i = 0; i < products.length; i++) {
    if (products[i].category === room) {
      count++;
    }
  }

  span.textContent = count + ' pieces';
});

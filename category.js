  const productsGrid = document.getElementById('productsGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cartCountEl = document.getElementById('cartCount');
  let cartCount = 0;

  const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
  for (const i of savedCart) {
    cartCount += i.qty;
  }
  cartCountEl.textContent = cartCount;

 
  function renderProducts(filterRoom = 'all') {
    productsGrid.innerHTML = ''; 

    for (let i = 0; i < products.length; i++) {
      const item = products[i];

      
      if (filterRoom !== 'all' && item.category !== filterRoom) {
        continue;
      }


      const stockHTML = item.stock 
        ? `<span class="stock-badge">${item.stock}</span>` 
        : '';

      // بناء الكارت ديناميكيًا
      const cardHTML = `
        <article class="product-card" data-category="${item.category}">
          <div class="product-img-wrap">
            <img src="${item.image}" alt="${item.title}">
            ${stockHTML}
            <span class="room-tag">${item.emoji} ${item.roomLabel}</span>
          </div>
          <div class="product-body">
            <div class="product-header">
              <h2 class="product-title">${item.emoji} ${item.title}</h2>
              <span class="product-price">${item.price}</span>
            </div>
            <p class="product-desc">${item.desc}</p>
            <div class="product-actions">
              <button class="btn-add" onclick="addToCart(${item.id})">Order Online</button>
            </div>
          </div>
        </article>
      `;

      productsGrid.innerHTML += cardHTML;
    }
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const selectedRoom = button.getAttribute('data-filter');
      renderProducts(selectedRoom);
    });
  });

  // 4. تحديث عداد السلة
  function addToCart(productId) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === productId);

    if (item) {
      item.qty++;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    cartCount++;
    cartCountEl.textContent = cartCount;

    const navBtn = document.getElementById('navCartBtn');
    navBtn.style.transform = 'scale(1.06)';
    setTimeout(() => {
      navBtn.style.transform = 'scale(1)';
    }, 180);
  
  }

  // استدعاء الدالة أول ما الصفحة تفتح لعرض كل المنتجات
  
  renderProducts('all')
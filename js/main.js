/* BOOTCAMP LA - JavaScript Core Logic */

document.addEventListener('DOMContentLoaded', function() {
  
  // 1. Initialize AOS Animations
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
      delay: 50
    });
  }

  // 2. Initialize Swiper Sliders
  
  // Hero Image Slider
  if (document.querySelector('.hero-slider')) {
    const heroSwiper = new Swiper('.hero-slider', {
      loop: true,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      speed: 1000,
      pagination: {
        el: '.hero-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.hero-button-next',
        prevEl: '.hero-button-prev',
      }
    });
  }

  // Testimonials Slider
  if (document.querySelector('.testimonials-slider')) {
    const testimonialSwiper = new Swiper('.testimonials-slider', {
      loop: true,
      spaceBetween: 30,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.testimonials-pagination',
        clickable: true,
      },
      breakpoints: {
        320: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        992: {
          slidesPerView: 3,
        }
      }
    });
  }

  // Success Stories Slider (If present on Success page or homepage)
  if (document.querySelector('.success-stories-slider')) {
    const successSwiper = new Swiper('.success-stories-slider', {
      loop: true,
      spaceBetween: 30,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.success-stories-pagination',
        clickable: true,
      },
      breakpoints: {
        320: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        }
      }
    });
  }

  // Trainers Slider
  if (document.querySelector('.trainers-slider')) {
    const trainersSwiper = new Swiper('.trainers-slider', {
      loop: true,
      spaceBetween: 30,
      navigation: {
        nextEl: '.trainers-button-next',
        prevEl: '.trainers-button-prev',
      },
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      breakpoints: {
        320: {
          slidesPerView: 1,
        },
        576: {
          slidesPerView: 2,
        },
        992: {
          slidesPerView: 3,
        },
        1200: {
          slidesPerView: 4,
        }
      }
    });
  }

  // 3. Scroll Triggered Animated Counters
  const counters = document.querySelectorAll('.counter-number');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.getAttribute('data-target'));
          const suffix = counter.getAttribute('data-suffix') || '';
          let count = 0;
          const duration = 2000; // 2 seconds
          const increment = target / (duration / 16); // ~60fps
          
          const updateCounter = () => {
            count += increment;
            if (count < target) {
              counter.innerText = Math.ceil(count) + suffix;
              requestAnimationFrame(updateCounter);
            } else {
              counter.innerText = target + suffix;
            }
          };
          updateCounter();
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // 4. E-Commerce Store Logic (Cart & Wishlist)
  let cart = JSON.parse(localStorage.getItem('bootcamp_cart')) || [];
  let wishlist = JSON.parse(localStorage.getItem('bootcamp_wishlist')) || [];
  
  const cartBadge = document.querySelector('.cart-badge');
  const wishlistBadge = document.querySelector('.wishlist-badge');
  
  function updateBadges() {
    if (cartBadge) {
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      cartBadge.innerText = totalItems;
      cartBadge.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
    if (wishlistBadge) {
      const totalWishlist = wishlist.length;
      wishlistBadge.innerText = totalWishlist;
      wishlistBadge.style.display = totalWishlist > 0 ? 'inline-block' : 'none';
    }
  }
  
  updateBadges();

  // Show Toast Helper
  function showToast(message, type = 'primary') {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
      // Create toast container dynamically if not present
      const container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
      document.body.appendChild(container);
    }
    
    const id = 'toast_' + Date.now();
    const toastHTML = `
      <div id="${id}" class="toast align-items-center text-white bg-${type} border-0" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="d-flex">
          <div class="toast-body">
            <i class="fas fa-info-circle me-2"></i> ${message}
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
      </div>
    `;
    
    document.getElementById('toastContainer').insertAdjacentHTML('beforeend', toastHTML);
    const toastEl = document.getElementById(id);
    const bsToast = new bootstrap.Toast(toastEl, { delay: 3000 });
    bsToast.show();
    
    // Remove element after hidden
    toastEl.addEventListener('hidden.bs.toast', () => {
      toastEl.remove();
    });
  }

  // Add To Cart Event
  document.body.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart-btn') || e.target.closest('.add-to-cart-btn')) {
      const btn = e.target.classList.contains('add-to-cart-btn') ? e.target : e.target.closest('.add-to-cart-btn');
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      const price = parseFloat(btn.getAttribute('data-price'));
      const image = btn.getAttribute('data-image');
      
      const existing = cart.find(item => item.id === id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ id, name, price, image, quantity: 1 });
      }
      
      localStorage.setItem('bootcamp_cart', JSON.stringify(cart));
      updateBadges();
      renderCart();
      showToast(`Added "${name}" to your cart!`, 'primary');
    }
    
    // Wishlist Toggle Event
    if (e.target.classList.contains('wishlist-btn') || e.target.closest('.wishlist-btn')) {
      const btn = e.target.classList.contains('wishlist-btn') ? e.target : e.target.closest('.wishlist-btn');
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      
      const index = wishlist.indexOf(id);
      if (index > -1) {
        wishlist.splice(index, 1);
        btn.classList.remove('text-danger');
        btn.innerHTML = '<i class="far fa-heart"></i>';
        showToast(`Removed "${name}" from wishlist.`, 'secondary');
      } else {
        wishlist.push(id);
        btn.classList.add('text-danger');
        btn.innerHTML = '<i class="fas fa-heart"></i>';
        showToast(`Added "${name}" to wishlist!`, 'success');
      }
      
      localStorage.setItem('bootcamp_wishlist', JSON.stringify(wishlist));
      updateBadges();
    }
  });

  // Render Cart Offcanvas content
  const cartList = document.getElementById('cartItemsList');
  const cartTotal = document.getElementById('cartTotalAmount');
  
  function renderCart() {
    if (!cartList) return;
    
    if (cart.length === 0) {
      cartList.innerHTML = `
        <div class="text-center py-5 text-muted">
          <i class="fas fa-shopping-basket fa-3x mb-3 text-secondary" style="opacity: 0.5;"></i>
          <p class="mb-0">Your cart is empty.</p>
        </div>
      `;
      if (cartTotal) cartTotal.innerText = '$0.00';
      return;
    }
    
    let total = 0;
    let itemsHTML = '';
    
    cart.forEach(item => {
      const subtotal = item.price * item.quantity;
      total += subtotal;
      
      itemsHTML += `
        <div class="cart-item d-flex align-items-center justify-content-between mb-3 pb-3 border-bottom">
          <div class="d-flex align-items-center">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image me-3">
            <div>
              <h6 class="mb-1 text-dark" style="font-size: 0.95rem; font-weight:600;">${item.name}</h6>
              <span class="text-primary font-weight-bold" style="font-size: 0.9rem;">$${item.price.toFixed(2)}</span>
            </div>
          </div>
          <div class="d-flex align-items-center">
            <div class="input-group input-group-sm me-2" style="width: 80px;">
              <button class="btn btn-outline-secondary px-2 btn-qty-minus" data-id="${item.id}" type="button">-</button>
              <input type="text" class="form-control text-center bg-transparent border-secondary p-0" value="${item.quantity}" readonly>
              <button class="btn btn-outline-secondary px-2 btn-qty-plus" data-id="${item.id}" type="button">+</button>
            </div>
            <button class="btn btn-sm btn-link text-danger p-0 ms-2 remove-item-btn" data-id="${item.id}">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        </div>
      `;
    });
    
    cartList.innerHTML = itemsHTML;
    if (cartTotal) cartTotal.innerText = `$${total.toFixed(2)}`;
  }

  // Cart action listeners (plus, minus, delete)
  if (cartList) {
    cartList.addEventListener('click', function(e) {
      const target = e.target;
      const plusBtn = target.closest('.btn-qty-plus');
      const minusBtn = target.closest('.btn-qty-minus');
      const removeBtn = target.closest('.remove-item-btn');
      
      if (plusBtn) {
        const id = plusBtn.getAttribute('data-id');
        const item = cart.find(i => i.id === id);
        if (item) item.quantity += 1;
      }
      
      if (minusBtn) {
        const id = minusBtn.getAttribute('data-id');
        const item = cart.find(i => i.id === id);
        if (item && item.quantity > 1) {
          item.quantity -= 1;
        } else if (item && item.quantity === 1) {
          cart = cart.filter(i => i.id !== id);
        }
      }
      
      if (removeBtn) {
        const id = removeBtn.getAttribute('data-id');
        cart = cart.filter(i => i.id !== id);
      }
      
      localStorage.setItem('bootcamp_cart', JSON.stringify(cart));
      updateBadges();
      renderCart();
    });
    
    // Initial render
    renderCart();
  }

  // 5. Filtration Logic for E-Commerce Store & Success Stories Grid
  
  // Store filtering
  const filterBtns = document.querySelectorAll('.store-filter-btn');
  const products = document.querySelectorAll('.product-item');
  
  if (filterBtns.length > 0 && products.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active', 'btn-primary-gradient'));
        filterBtns.forEach(b => b.classList.add('btn-outline-custom'));
        
        btn.classList.add('active', 'btn-primary-gradient');
        btn.classList.remove('btn-outline-custom');
        
        const cat = btn.getAttribute('data-filter');
        
        products.forEach(prod => {
          const prodCat = prod.getAttribute('data-category');
          if (cat === 'all' || prodCat === cat) {
            prod.style.display = 'block';
            prod.setAttribute('data-aos', 'fade-up');
          } else {
            prod.style.display = 'none';
          }
        });
      });
    });
  }

  // Success Stories Gallery filtration
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  if (galleryFilterBtns.length > 0 && galleryItems.length > 0) {
    galleryFilterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        galleryFilterBtns.forEach(b => b.classList.remove('active', 'btn-primary-gradient'));
        galleryFilterBtns.forEach(b => b.classList.add('btn-outline-custom'));
        
        btn.classList.add('active', 'btn-primary-gradient');
        btn.classList.remove('btn-outline-custom');
        
        const filter = btn.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
          const itemTags = item.getAttribute('data-tags').split(' ');
          if (filter === 'all' || itemTags.includes(filter)) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // 6. Blog Page Search & Category Filter
  const blogSearch = document.getElementById('blogSearchInput');
  const blogCards = document.querySelectorAll('.blog-item');
  const blogFilterBtns = document.querySelectorAll('.blog-filter-btn');

  function filterBlog() {
    const query = blogSearch ? blogSearch.value.toLowerCase() : '';
    const activeBtn = document.querySelector('.blog-filter-btn.active');
    const category = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';

    blogCards.forEach(card => {
      const title = card.querySelector('.blog-title').innerText.toLowerCase();
      const excerpt = card.querySelector('.blog-excerpt') ? card.querySelector('.blog-excerpt').innerText.toLowerCase() : '';
      const cardCategory = card.getAttribute('data-category');
      
      const matchesSearch = title.includes(query) || excerpt.includes(query);
      const matchesCategory = category === 'all' || cardCategory === category;
      
      if (matchesSearch && matchesCategory) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (blogSearch) {
    blogSearch.addEventListener('input', filterBlog);
  }

  if (blogFilterBtns.length > 0) {
    blogFilterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        blogFilterBtns.forEach(b => b.classList.remove('active', 'btn-primary-gradient'));
        blogFilterBtns.forEach(b => b.classList.add('btn-outline-custom'));
        
        btn.classList.add('active', 'btn-primary-gradient');
        btn.classList.remove('btn-outline-custom');
        
        filterBlog();
      });
    });
  }

  // 7. Booking / Consultation Form Submit handler
  const bookingForm = document.getElementById('consultationForm') || document.getElementById('bookingForm') || document.getElementById('contactForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Select submit button to show loading
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Submitting...';
      
      // Simulate API submit delay
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        bookingForm.reset();
        
        showToast('Your request has been sent successfully! Our coaching team will reach out to you shortly.', 'success');
      }, 1500);
    });
  }

  // Newsletter Submit handlers
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value) {
        showToast(`Thank you! "${input.value}" has been subscribed to the Bootcamp LA newsletter.`, 'success');
        input.value = '';
      }
    });
  });

});

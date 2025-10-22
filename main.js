// Highlight current page link

document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.middleNavs a, .rightNavs a');

  let currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    let linkPage = new URL(link.href, window.location.origin).pathname.split('/').pop() || 'index.html';

    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });
});




// Search icon popup
const SearchIcon = document.querySelector('.SearchIcon');
const searchItems = document.querySelector('.searchItems');

SearchIcon.addEventListener('click', function (e) {
  e.preventDefault();
  e.stopPropagation();

  if (searchItems.style.display === 'flex') {
    searchItems.style.display = 'none';
  } else {
    searchItems.style.display = 'flex';
  }
});

document.addEventListener('click', function () {
  searchItems.style.display = 'none';
});

searchItems.addEventListener('click', function (e) {
  e.stopPropagation();
});

document.querySelector('.searchBtn').addEventListener('click', function () {
  let query = document.querySelector('.searchBar').value.trim();

  window.location.href = `./products.html?search=${encodeURIComponent(query)}`;
});

// Mobile button access
document.addEventListener('DOMContentLoaded', function () {
  const mobileBtn = document.querySelector('.mobileBtn');
  const middleNavs = document.querySelector('.middleNavs');

  mobileBtn.addEventListener('click', function () {
    middleNavs.classList.toggle('active');
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.mobileBtn') && !event.target.closest('.middleNavs')) {
      middleNavs.classList.remove('active');
    }
  });
});

// Category image EventListener
document.addEventListener('DOMContentLoaded', function () {
  const categoryContainers = document.querySelectorAll('.category-container');

  categoryContainers.forEach(container => {
    const img = container.querySelector('img');
    const href = img?.dataset.href;

    container.style.cursor = 'pointer';

    container.addEventListener('click', function () {
      if (href) {
        window.location.href = href;
      }
    });

    container.addEventListener('mouseenter', function () {
      this.style.transform = 'scale(1.03)';
      this.style.transition = 'transform 0.3s ease';
    });

    container.addEventListener('mouseleave', function () {
      this.style.transform = 'scale(1)';
    });
  });
});

// Customer count
document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.stat-number');
  let animationStarted = false;

  function animateCounter(counter) {
    const target = +counter.getAttribute('data-target');
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    const startValue = 0;

    function updateCounter(currentTime) {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const currentValue = Math.floor(progress * target);

      counter.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  }

  function startCountersWhenVisible() {
    if (animationStarted) return;

    const container = document.querySelector('.stylekart-container');
    if (!container) return;
    const containerPosition = container.getBoundingClientRect();
    const screenPosition = window.innerHeight / 1.3;

    if (containerPosition.top < screenPosition) {
      animationStarted = true;
      counters.forEach(counter => {
        animateCounter(counter);
      });
      window.removeEventListener('scroll', startCountersWhenVisible);
    }
  }

  window.addEventListener('scroll', startCountersWhenVisible);
  startCountersWhenVisible();
});

// Quantity increment/decrement
document.addEventListener('DOMContentLoaded', function () {
  const quantityInput = document.querySelector('.product-actions input');

  if (quantityInput) {
    document.querySelector('.product-actions').addEventListener('click', function (e) {
      if (e.target.classList.contains('add-to-cart')) {
        alert('Added to cart: ' + quantityInput.value + ' × ' + document.querySelector('.product-info h1').textContent);
      }
      if (e.target.classList.contains('buy-now')) {
        alert('Proceed to checkout for ' + quantityInput.value + ' × ' + document.querySelector('.product-info h1').textContent);
      }
      if (e.target.classList.contains('add-to-wishlist')) {
        alert('Added to wishlist: ' + document.querySelector('.product-info h1').textContent);
      }
    });
  }
});

// Wishlist functionality
document.addEventListener('DOMContentLoaded', function () {
  const wishlistButton = document.querySelector('.add-to-wishlist');

  if (wishlistButton) {
    wishlistButton.addEventListener('click', function () {
      const nameEl = document.querySelector('.product-info h1');
      const priceEl = document.querySelector('.product-price');
      const imageEl = document.querySelector('.main-image img');
      const colorEl = document.querySelector('.product-meta span:first-child');
      const sizeEl = document.querySelector('.product-meta span:last-child');
      const ratingEl = document.querySelector('.product-star');

      const product = {
        id: 'product7',
        name: nameEl ? nameEl.textContent : '',
        price: priceEl ? priceEl.textContent : '',
        image: imageEl ? imageEl.src : '',
        color: colorEl ? colorEl.textContent.replace('Color: ', '') : '',
        sizes: sizeEl ? sizeEl.textContent.replace('Size: ', '') : '',
        rating: ratingEl ? ratingEl.textContent : ''
      };

      let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

      const isProductInWishlist = wishlist.some(item => item.id === product.id);

      if (!isProductInWishlist) {
        wishlist.push(product);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));

        alert('Product added to wishlist!');

        wishlistButton.textContent = '✓ Added to Wishlist';
        wishlistButton.style.backgroundColor = '#4CAF50';

        setTimeout(() => {
          wishlistButton.textContent = 'Add to Wishlist';
          wishlistButton.style.backgroundColor = '';
        }, 10000);
      } else {
        alert('This product is already in your wishlist!');
      }
    });
  }
});


// adding in wishlist
document.addEventListener('DOMContentLoaded', function () {
  const wishlistContainer = document.getElementById('wishlist-items-container');
  if (!wishlistContainer) return;
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

  if (wishlist.length === 0) {
    wishlistContainer.innerHTML = `
      <div class="empty-wishlist">
        <i class="fa-regular fa-heart"></i>
        <p>Your wishlist is empty</p>
        <a href="./products.html" class="continue-shopping">Continue Shopping</a>
      </div>
    `;
  } else {
    wishlistContainer.innerHTML = wishlist.map(item =>
      `<div class="wishlist-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}">
        <div class="wishlist-item-details">
          <div class="wishlist-item-name">${item.name}</div>
          <div class="wishlist-item-price">${item.price}</div>
          <div class="wishlist-item-meta">
            <div>${item.color}</div>
            <div>Size: ${item.sizes}</div>
            <div>${item.rating}</div>
          </div>
          <div class="wishlist-item-actions">
            <button class="move-to-cart">Move to Cart</button>
            <button class="remove-item">Remove</button>
          </div>
        </div>
      </div>`
    ).join('');


    document.querySelectorAll('.remove-item').forEach(button => {
      button.addEventListener('click', function () {
        const itemElement = this.closest('.wishlist-item');
        const itemId = itemElement.dataset.id;

        const updatedWishlist = wishlist.filter(item => item.id !== itemId);
        localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));


        itemElement.remove();

        if (updatedWishlist.length === 0) {
          wishlistContainer.innerHTML = `
            <div class="empty-wishlist">
              <i class="fa-regular fa-heart"></i>
              <p>Your wishlist is empty</p>
              <a href="./products.html" class="continue-shopping">Continue Shopping</a>
            </div>
          `;
        }
      });
    });
  }
});



// cart functionality

document.addEventListener('DOMContentLoaded', function () {

  const quantityBtns = document.querySelectorAll('.quantity-btn');
  const quantityInputs = document.querySelectorAll('.quantity-input');
  const removeBtns = document.querySelectorAll('.remove-item');
  const checkoutBtn = document.querySelector('.checkout-btn');




  quantityBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const input = this.parentElement.querySelector('.quantity-input');
      let value = parseInt(input.value);

      if (this.textContent === '+') {
        value++;
      } else if (this.textContent === '-' && value > 1) {
        value--;
      }

      input.value = value;
      updateCartSummary();
    });
  });

  removeBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const cartItem = this.closest('.cart-item');
      cartItem.style.animation = 'fadeOut 0.3s ease';

      setTimeout(() => {
        cartItem.remove();
        updateCartSummary();


        if (document.querySelectorAll('.cart-item').length === 0) {
          document.querySelector('.cart-items').innerHTML = `
            <div class="empty-cart">
              <i class="fa-solid fa-cart-shopping"></i>
              <p>Your cart is empty</p>
              <a href="./products.html" class="continue-shopping">Continue Shopping</a>
            </div>
          `;
        }
      }, 300);
    });
  });


  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function () {
      alert('Proceeding to checkout!');
    });
  }


  function updateCartSummary() {

    console.log('Cart updated - would recalculate totals here');
  }
});


// Faq content

const buttons = document.querySelectorAll(".faq button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const faq = button.nextElementSibling;

    button.classList.toggle("active");
    faq.classList.toggle("show");
  });
});



// Login And contact submission 
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw-xNFHQBSAYCjGCPly3NFQAnx8cMVTTTWKyorZ-VJ_sv05PsktmkDegKxxRUve64VN/exec';

// ==================== CONTACT FORM ====================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitButton = document.getElementById('send-msg-button');
        const originalButtonText = submitButton.textContent;
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
        
        submitToGoogleSheet({name, email, subject, message}, function() {
            alert('Message sent successfully!');
            contactForm.reset();
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        });
    });
}

// ==================== LOGIN FORM ====================
const loginBtn = document.getElementById('login-btn');

if (loginBtn) {
    loginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('user-name').value.trim();
        const password = document.getElementById('password-login').value.trim();
        
        if (!username || !password) {
            alert('Please enter both username and password');
            return;
        }
        
        if (username.length < 3) {
            alert('Username must be at least 3 characters');
            return;
        }
        
        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }
        
        loginBtn.disabled = true;
        loginBtn.textContent = 'Logging in...';
        
        submitToGoogleSheet({action: 'login', username, password}, function() {
            alert('Login successful! Welcome back.');
            window.loggedInUser = username;
            window.location.href = './index.html';
        });
    });
}

// ==================== SIGNUP FORM ====================
const signupBtn = document.getElementById('signup-btn');

if (signupBtn) {
    signupBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('signup-username').value.trim();
        const password = document.getElementById('signup-password').value.trim();
        
        if (!username || !password) {
            alert('Please enter both username and password');
            return;
        }
        
        if (username.length < 3) {
            alert('Username must be at least 3 characters');
            return;
        }
        
        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }
        
        signupBtn.disabled = true;
        signupBtn.textContent = 'Creating account...';
        
        submitToGoogleSheet({action: 'signup', username, password}, function() {
            alert('Account created successfully! Please login.');
            window.location.href = './login.html';
        });
    });
}

// ==================== SUBMIT FUNCTION ====================
function submitToGoogleSheet(data, callback) {
    console.log('Submitting to Google Sheet:', data);
    
    // Create form
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = SCRIPT_URL;
    form.target = 'hidden_iframe_' + Date.now();
    form.style.display = 'none';
    
   
    for (let key in data) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = data[key];
        form.appendChild(input);
    }
    
   
    const iframe = document.createElement('iframe');
    iframe.name = form.target;
    iframe.style.display = 'none';
    
    
    document.body.appendChild(iframe);
    document.body.appendChild(form);
    
    form.submit();
    
    
    setTimeout(() => {
        callback();
        document.body.removeChild(iframe);
        document.body.removeChild(form);
    }, 1500);
}
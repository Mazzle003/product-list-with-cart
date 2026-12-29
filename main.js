'use strict';
const addCartBtns = document.querySelectorAll('.add-to-cart-btn');
const qtyValue = document.querySelectorAll('.quantity-value');
const increaseQty = document.querySelectorAll('.increment');
const decreaseQty = document.querySelectorAll('.decrement');
const productImageBoxes = document.querySelectorAll('.product-img-box');
const cartTitle = document.querySelector('.cart-title');
const productNames = document.querySelectorAll('.product-name');
const productPrices = document.querySelectorAll('.product-price');
const cartItemsBox = document.querySelector('.cart-items-box');

let counts = Array(addCartBtns.length).fill(0);

// 1. Make Your Cart(0) change number
function updateCartTitle() {
  let total = 0;
  counts.forEach((count) => {
    total = total + count;
  });
  cartTitle.textContent = `Your Cart (${total})`;
}

// 2. Make the image get a red border when selected
function updateImageBorder(i) {
  if (counts[i] > 0) {
    productImageBoxes[i].classList.add('ring-2', 'ring-[#c73a0f]', 'rounded-[1rem]', 'transition-all', 'duration-300');
  } else {
    productImageBoxes[i].classList.remove('ring-2', 'ring-[#c73a0f]', 'rounded-[1rem]');
  }
}

const cartContent = document.querySelector('.cart-content');
const emptyCart = document.querySelector('.empty-cart');
const totalPrice = document.querySelector('.total-price');

function renderCart() {
  let html = '';
  let total = 0;

  for (let j = 0; j < counts.length; j++) {
    if (counts[j] > 0) {
      const name = productNames[j].textContent;
      const price = parseFloat(productPrices[j].textContent.replace('$', ''));
      total += price * counts[j];

      html += `
        <span class="order border-b border-[#f4edeb] pb-[1rem] flex items-center justify-between">
        <span>
          <p class="text-[#260f08] font-[600] mb-[0.5rem]">${name}</p>
          <span class="flex items-center gap-[1rem]">
            <p class="text-[#c73a0f] font-[700]">${counts[j]}x</p>
            <p>@ $${price.toFixed(2)}</p>
            <p class="font-[600]">$${(counts[j] * price).toFixed(2)}</p>
          </span>
        </span>
        <button data-index="${j}" class="remove-btn text-[#c9aea6] hover:text-[#000] border border-[#c9aea6] hover:border-[#000] rounded-full w-8 h-8 cursor-pointer flex items-center justify-center transition-all duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
            <path fill="currentColor" d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/>
          </svg>
        </button>
      </span>
      `;
    }
  }

  cartItemsBox.innerHTML = html;
  totalPrice.innerHTML = `$${total.toFixed(2)}`;

  if (html === '') {
    emptyCart.classList.remove('hidden');
    cartContent.classList.add('hidden');
  } else {
    emptyCart.classList.add('hidden');
    cartContent.classList.remove('hidden');
  }
}

addCartBtns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    if (!btn.children[0].classList.contains('hidden')) {
      counts[i] = 1;
      qtyValue[i].textContent = counts[i];
      qtyValue[i].classList.add('font-[700]');

      btn.children[1].classList.remove('hidden');
      btn.children[0].classList.add('hidden');
    }

    updateCartTitle();
    updateImageBorder(i);
    renderCart();
  });
});

increaseQty.forEach((increase, i) => {
  increase.addEventListener('click', (e) => {
    e.stopPropagation(); // stop it from also triggering the Add to Cart click
    counts[i]++;
    qtyValue[i].textContent = counts[i];

    updateCartTitle();
    // updateImageBorder(i);
    renderCart();
  });
});

decreaseQty.forEach((decrease, i) => {
  decrease.addEventListener('click', (e) => {
    e.stopPropagation();
    counts[i]--;

    if (counts[i] <= 0) {
      counts[i] = 0;
      // go back to showing "Add to Cart"
      addCartBtns[i].children[1].classList.add('hidden');
      addCartBtns[i].children[0].classList.remove('hidden');
    }

    qtyValue[i].textContent = counts[i];

    updateCartTitle();
    updateImageBorder(i);
    renderCart();
  });
});

cartItemsBox.addEventListener('click', function (e) {
  const btn = e.target.closest('.remove-btn');
  console.log(btn);
  if (!btn) return;
  const index = Number(btn.dataset.index);
  counts[index] = 0;
  qtyValue[index].textContent = counts[index];
  addCartBtns[index].children[1].classList.add('hidden');
  addCartBtns[index].children[0].classList.remove('hidden');
  updateCartTitle();
  updateImageBorder(index);
  renderCart();
});

const confirmOrderBtn = document.querySelector('.confirm-order-btn');
const overlay = document.querySelector('.overlay');
const modal = document.querySelector('.modal');
const modalItems = document.querySelector('.modal-items');
const startNewOrderBtn = document.querySelector('.start-new-order-btn');
const modalTotalPrice = modal.querySelector('.total-price');

function renderOrderSummary() {
  let html = '';
  let total = 0;

  for (let j = 0; j < counts.length; j++) {
    if (counts[j] > 0) {
      const name = productNames[j].textContent;
      const price = parseFloat(productPrices[j].textContent.replace('$', ''));
      total += price * counts[j];
      const thumbnail = productImageBoxes[j].querySelector('img').getAttribute('src').replace('-mobile', '-thumbnail');

      html += `
        <div class="flex items-center justify-between gap-[1rem] md:gap-[2rem] pb-[1rem] border-b border-[#f4edeb]">
          <span class="flex items-center gap-[1rem]">
            <img class="w-25 h-25" src="${thumbnail}" alt="Dessert thumbnail" />
            <span class="flex flex-col gap-[1rem]">
              <p class="font-[700]">${name}</p>
              <span class="flex items-center gap-[2rem]">
                <p class="text-[#c73a0f] font-[600]">${counts[j]}x</p>
                <p class="unit-price text-[#87635a]">@ $${price.toFixed(2)}</p>
              </span>
            </span>
          </span>

          <div class="per-unit-total text-[1.6rem] font-[500]">$${(counts[j] * price).toFixed(2)}</div>
        </div>
      `;
    }
  }

  modalItems.innerHTML = html;
  modalTotalPrice.textContent = `$${total.toFixed(2)}`;
}

confirmOrderBtn.addEventListener('click', () => {
  overlay.classList.remove('hidden');
  modal.classList.remove('hidden');

  renderOrderSummary();
});

// Restart Everything
startNewOrderBtn.addEventListener('click', () => {
  overlay.classList.add('hidden');
  modal.classList.add('hidden');

  counts = Array(addCartBtns.length).fill(0);
  counts.forEach((count, i) => {
    addCartBtns[i].children[1].classList.add('hidden');
    addCartBtns[i].children[0].classList.remove('hidden');
    updateImageBorder(i);
  });

  updateCartTitle();
  renderCart();
});


import {
  cart,
  removeFromCart,
  updateDeliveryOption
} from '../data/cart.js';

import { products } from '../data/products.js';
import { formatCurrency } from './utils/money.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
import { deliveryOptions } from '../data/deliveryOptions.js';

// Generate and render the order summary
function renderOrderSummary() {
    
  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    // Find the matching product
    const matchingProduct = products.find((product) => {
      return product.id === productId;
    });

    if (!matchingProduct) {
      return;
    }

    // Find the selected delivery option
    const deliveryOption = deliveryOptions.find((option) => {
      return option.id === String(cartItem.deliveryOptionId);
    });

    if (!deliveryOption) {
      throw new Error(
        `Invalid delivery option ID: ${cartItem.deliveryOptionId}`
      );
    }

    // Calculate the delivery date
    const deliveryDate = dayjs().add(
      deliveryOption.deliveryDays,
      'days'
    );

    const dateString = deliveryDate.format('dddd, MMMM D');

    // Generate HTML for this cart item
    cartSummaryHTML += `
      <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
        <div class="delivery-date">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img
            class="product-image"
            src="${matchingProduct.image}"
          >

          <div class="cart-item-details">
            <div class="product-name">
              ${matchingProduct.name}
            </div>

            <div class="product-price">
              $${formatCurrency(matchingProduct.priceCents)}
            </div>

            <div class="product-quantity">
              <span>
                Quantity:
                <span class="quantity-label">${cartItem.quantity}</span>
              </span>

              <span class="update-quantity-link link-primary">
                Update
              </span>

              <span
                class="delete-quantity-link link-primary js-delete-link"
                data-product-id="${matchingProduct.id}"
              >
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>

            ${deliveryOptionsHTML(matchingProduct, cartItem)}
          </div>
        </div>
      </div>
    `;
  });

  // Render all cart items at once
  document.querySelector('.js-order-summary').innerHTML =
    cartSummaryHTML;

  // Attach delete listeners after rendering
  document.querySelectorAll('.js-delete-link').forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;

      removeFromCart(productId);
      renderOrderSummary();
    });
  });

  // Attach delivery-option listeners after rendering
  document.querySelectorAll('.js-delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      const { productId, deliveryOptionId } = element.dataset;

      updateDeliveryOption(productId, deliveryOptionId);

      // Recalculate dates and display the updated selection
      renderOrderSummary();
    });
  });
}

// Generate the delivery options for one cart item
function deliveryOptionsHTML(matchingProduct, cartItem) {
  let html = '';

  deliveryOptions.forEach((deliveryOption) => {
    const deliveryDate = dayjs().add(
      deliveryOption.deliveryDays,
      'days'
    );

    const dateString = deliveryDate.format('dddd, MMMM D');

    const priceString =
      deliveryOption.priceCents === 0
        ? 'FREE'
        : `$${formatCurrency(deliveryOption.priceCents)} -`;

    const isChecked =
      String(deliveryOption.id) === String(cartItem.deliveryOptionId);

    html += `
      <div
        class="delivery-option js-delivery-option"
        data-product-id="${matchingProduct.id}"
        data-delivery-option-id="${deliveryOption.id}"
      >
        <input
          type="radio"
          ${isChecked ? 'checked' : ''}
          class="delivery-option-input"
          name="delivery-option-${matchingProduct.id}"
        >

        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>

          <div class="delivery-option-price">
            ${priceString} Shipping
          </div>
        </div>
      </div>
    `;
  });

  return html;
}

// Initial render
renderOrderSummary();

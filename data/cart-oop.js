function Cart (localStorageKey) {

    const cart = {
  cartItems: undefined,

  loadFromStorage() {
    this.cartItems =
      JSON.parse(localStorage.getItem(localStorageKey)) || [];

    this.cartItems.forEach((cartItem) => {
      if (!cartItem.deliveryOptionId) {
        cartItem.deliveryOptionId = '1';
      }
    });
  },

  saveToStorage() {
    localStorage.setItem(
      localStorageKey,
      JSON.stringify(this.cartItems)
    );
  },

  addToCart(productId) {
    let matchingItem;

    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }
    });

    if (matchingItem) {
      matchingItem.quantity += 1;
    } else {
      this.cartItems.push({
        productId: productId,
        quantity: 1,
        deliveryOptionId: '1'
      });
    }

    this.saveToStorage();
  },

  removeFromCart(productId) {
    this.cartItems = this.cartItems.filter(
      (cartItem) => cartItem.productId !== productId
    );

    this.saveToStorage();
  },

  updateDeliveryOption(productId, deliveryOptionId) {
    const matchingItem = this.cartItems.find(
      (cartItem) => cartItem.productId === productId
    );

    if (!matchingItem) {
      return;
    }

    matchingItem.deliveryOptionId = deliveryOptionId;

    this.saveToStorage();
  }
};

return cart;
}

const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');

cart.loadFromStorage();

businessCart.loadFromStorage();


console.log(cart);
console.log(businessCart);
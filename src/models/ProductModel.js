class ProductModel {
  constructor() {
    this.products = [];
    this.cart = [];
  }

  async fetchProducts() {
    try {
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();
      this.products = data.products;
      return this.products;
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  }

  addToCart(product) {
    const existingItem = this.cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
  }

  getCart() {
    return this.cart;
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}

export default ProductModel;
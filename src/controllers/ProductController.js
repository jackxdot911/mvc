class ProductController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }

  async loadProducts() {
    const products = await this.model.fetchProducts();
    this.view.renderProducts(products);
  }

  addToCart(product) {
    this.model.addToCart(product);
    this.view.updateCart(this.model.getCart(), this.model.getCartTotal());
  }

  removeFromCart(productId) {
    this.model.removeFromCart(productId);
    this.view.updateCart(this.model.getCart(), this.model.getCartTotal());
  }
}

export default ProductController;
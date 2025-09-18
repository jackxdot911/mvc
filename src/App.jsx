import ProductModel from './models/ProductModel';
import ProductController from './controllers/ProductController';
import ProductView from './views/ProductView';

const model = new ProductModel();
const controller = new ProductController(model, null);

function App() {
  return <ProductView controller={controller} />;
}

export default App
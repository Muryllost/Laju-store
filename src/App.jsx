import Home from "./pages/Home";
import { ProductsProvider } from "./context/ProductsContext";

export default function App() {
  return (
    <ProductsProvider>
      <Home />
    </ProductsProvider>
  );
}

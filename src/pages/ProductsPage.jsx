import { useLocation } from "react-router-dom";
import ProductCard from "../features/products/ProductCard";

const ProductsPage = () => {
  const { state } = useLocation();

  const title = state?.title || "Products";
  const products = state?.products || [];
  console.log(products);
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-8">{title}</h1>

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import HeroSlider from "../components/HeroSlider";
import HomeSection from "../components/HomeSection";
import ProductGrid from "../features/products/ProductGrid";

import {
  setProducts,
  setCategories,
  setLoading,
  setError,
} from "../features/products/productSlice";

import {
  getProducts,
  getCategories,
  getProductsByCategory,
} from "../services/productService";

const Home = () => {
  const dispatch = useDispatch();

  const { products, selectedCategory } = useSelector((state) => state.products);

  useEffect(() => {
    loadProducts();
  }, [selectedCategory]);

  const loadProducts = async () => {
    try {
      dispatch(setLoading(true));

      let data = [];

      if (selectedCategory === "All") {
        // Fetch all products
        data = await getProducts();
      } else {
        // Fetch only selected category
        data = await getProductsByCategory(selectedCategory);
      }

      dispatch(setProducts(data));

      const categories = await getCategories();
      dispatch(setCategories(categories));
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  // Home Sections (only used when "All" is selected)
  const electronics = products.filter((p) =>
    ["smartphones", "laptops", "mobile-accessories"].includes(p.category),
  );

  const beauty = products.filter((p) =>
    ["beauty", "fragrances", "skin-care"].includes(p.category),
  );

  const furniture = products.filter((p) =>
    ["furniture", "home-decoration"].includes(p.category),
  );

  const groceries = products.filter((p) => ["groceries"].includes(p.category));

  return (
    <>
      <HeroSlider />

      {selectedCategory === "All" && (
        <div className="max-w-7xl mx-auto px-4 -mt-28 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <HomeSection title="Electronics" products={electronics} />

            <HomeSection title="Beauty" products={beauty} />

            <HomeSection title="Furniture" products={furniture} />

            <HomeSection title="Groceries" products={groceries} />
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">
          {selectedCategory === "All" ? "Featured Products" : selectedCategory}
        </h2>

        <ProductGrid />
      </div>
    </>
  );
};

export default Home;

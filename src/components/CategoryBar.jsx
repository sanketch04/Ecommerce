import { useDispatch, useSelector } from "react-redux";
import { setSelectedCategory } from "../features/products/productSlice";

const CategoryBar = () => {
  const dispatch = useDispatch();

  const { categories, selectedCategory } = useSelector(
    (state) => state.products,
  );

  return (
    <div className="bg-white shadow">
      <div className="max-w-7xl mx-auto flex gap-4 overflow-x-auto px-4 py-3">
        <button
          onClick={() => dispatch(setSelectedCategory("All"))}
          className={`px-4 py-2 rounded-full whitespace-nowrap ${
            selectedCategory === "All" ? "bg-black text-white" : "bg-gray-100"
          }`}
        >
          All
        </button>

        {categories.map((category) => {
          const name = typeof category === "string" ? category : category.slug;

          return (
            <button
              key={name}
              onClick={() => dispatch(setSelectedCategory(name))}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${
                selectedCategory === name
                  ? "bg-black text-white"
                  : "bg-gray-100"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryBar;

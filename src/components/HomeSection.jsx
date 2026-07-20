import { useNavigate } from "react-router-dom";

const HomeSection = ({ title, products }) => {
  const navigate = useNavigate();

  const handleSeeMore = () => {
    navigate("/products", {
      state: {
        title,
        products,
      },
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <div className="grid grid-cols-2 gap-4">
        {products.slice(0, 4).map((product) => (
          <div key={product.id}>
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-32 object-cover rounded"
            />
            <p className="text-sm mt-2 line-clamp-2">{product.title}</p>
          </div>
        ))}
      </div>

      <button
        onClick={handleSeeMore}
        className="mt-5 text-blue-600 hover:underline font-medium"
      >
        See More
      </button>
    </div>
  );
};

export default HomeSection;

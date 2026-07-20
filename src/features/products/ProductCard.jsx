import { FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../cart/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const cartItem = useSelector((state) =>
    state.cart.cartItems.find((item) => item.id === product.id),
  );

  const price = Math.round(product.price * 85);

  const discountPrice = Math.round(
    price - (price * product.discountPercentage) / 100,
  );

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl transition-all duration-300 overflow-hidden group relative">
      {/* Discount Badge */}
      <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full z-10">
        {product.discountPercentage.toFixed(0)}% OFF
      </div>

      {/* Product Image */}
      <div className="h-60 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-48 object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h2 className="font-semibold text-lg line-clamp-2 h-14">
          {product.title}
        </h2>

        <p className="text-sm text-gray-500 mt-1">{product.brand}</p>

        <div className="flex items-center mt-2">
          <FaStar className="text-yellow-500" />
          <span className="ml-1 text-sm font-medium">{product.rating}</span>
        </div>

        <div className="mt-3 flex items-end gap-2">
          <span className="text-2xl font-bold text-green-700">
            ₹{discountPrice}
          </span>

          <span className="line-through text-gray-400">₹{price}</span>
        </div>

        <p className="text-green-600 text-sm mt-2 font-medium">
          {product.stock > 0 ? "In Stock" : "Out of Stock"}
        </p>

        {!cartItem ? (
          <button
            onClick={() => dispatch(addToCart(product))}
            className="w-full mt-5 bg-yellow-400 hover:bg-yellow-500 rounded-lg py-3 font-semibold transition"
          >
            Add To Cart
          </button>
        ) : (
          <button
            onClick={() => dispatch(removeFromCart(product.id))}
            className="w-full mt-5 bg-red-500 hover:bg-red-600 text-white rounded-lg py-3 font-semibold transition"
          >
            Remove From Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;

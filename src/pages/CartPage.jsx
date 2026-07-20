import { useDispatch, useSelector } from "react-redux";
import { increaseQuantity, decreaseQuantity } from "../features/cart/cartSlice";

const CartPage = () => {
  const dispatch = useDispatch();

  const { cartItems, totalPrice, totalQuantity } = useSelector(
    (state) => state.cart,
  );

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto py-20 text-center">
        <h1 className="text-4xl font-bold">🛒 Your Cart is Empty</h1>

        <p className="text-gray-500 mt-4">
          Add some products to continue shopping.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow p-5 flex gap-6"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-32 h-32 object-contain"
              />

              <div className="flex-1">
                <h2 className="text-xl font-semibold">{item.title}</h2>

                <p className="text-gray-500">{item.brand}</p>

                <p className="text-2xl font-bold text-green-700 mt-3">
                  ₹{Math.round(item.price * 85)}
                </p>

                <div className="flex items-center gap-4 mt-5">
                  <button
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    className="bg-gray-200 w-10 h-10 rounded"
                  >
                    -
                  </button>

                  <span className="font-bold text-lg">{item.quantity}</span>

                  <button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    className="bg-gray-200 w-10 h-10 rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h2 className="text-2xl font-bold">Order Summary</h2>

          <div className="flex justify-between mt-6">
            <span>Total Items</span>

            <span>{totalQuantity}</span>
          </div>

          <div className="flex justify-between mt-4">
            <span>Total Price</span>

            <span className="font-bold text-green-700">
              ₹{Math.round(totalPrice * 85)}
            </span>
          </div>

          <button className="w-full mt-8 bg-yellow-400 hover:bg-yellow-500 py-3 rounded-lg font-semibold">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

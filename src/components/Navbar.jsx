import { FiMenu, FiSearch, FiShoppingCart } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { logout } from "../features/auth/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { totalQuantity } = useSelector((state) => state.cart);
  const { isLoggedIn, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="bg-[#131921] text-white h-16 flex items-center px-6 justify-between shadow-md">
      {/* Left */}
      <div className="flex items-center gap-6">
        <h1
          onClick={() => navigate("/")}
          className="text-3xl font-bold cursor-pointer"
        >
          Shop<span className="text-orange-400">Hub</span>
        </h1>

        <button className="flex items-center gap-2 hover:border border-white px-2 py-1 rounded">
          <FiMenu />
          <span>All</span>
        </button>
      </div>

      {/* Search */}
      <div className="hidden md:flex flex-1 mx-10">
        <input
          type="text"
          placeholder="Search Products..."
          className="w-full px-4 py-2 text-black bg-white outline-none rounded-l-md"
        />

        <button className="bg-orange-400 px-5 rounded-r-md hover:bg-orange-500">
          <FiSearch size={22} className="text-black" />
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        {/* Login / Logout */}
        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <span className="hidden md:block">
              Hello, <b>{user.username}</b>
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md text-sm font-semibold"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-md font-semibold"
          >
            Login
          </Link>
        )}

        {/* Cart */}
        <div
          onClick={() => navigate("/cart")}
          className="flex items-center gap-2 cursor-pointer hover:border border-white px-2 py-1 rounded"
        >
          <div className="relative">
            <FiShoppingCart size={30} />

            <span className="absolute -top-2 -right-2 bg-orange-500 rounded-full h-5 w-5 flex items-center justify-center text-xs">
              {totalQuantity}
            </span>
          </div>

          <span className="font-semibold">Cart</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

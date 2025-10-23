import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleTagFilter, clearFilters } from "../redux/slices/filterSlice";

function Navbar() {
  const dispatch = useDispatch();
  const cartCount = useSelector((state) => state.cart.items.length);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="relative bg-white shadow px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-black">
        UrbanStitch
      </Link>

      <div className="flex items-center space-x-6">
        <Link to="/" className="text-black hover:text-gray-600">
          Home
        </Link>

        {/* Category dropdown wrapper */}
        <div className="relative group">
          <Link to="/Shop" className="text-black hover:text-gray-600 flex items-center justify-center cursor-pointer ">
            Shop
            <span className="scale-80 mt-1 hidden group-hover:block">&#9660;</span>
            <span className="scale-75 mt-1  block group-hover:hidden">&#9661;</span>
          </Link>
          {/* Dropdown */}
          <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg z-50 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition duration-200">
            <div className="flex p-3 gap-4">
              {["Men", "Women"].map((category) => (
                <div key={category} className="flex-1">
                  <span className="font-semibold  text-gray-800 mb-2 hover:cursor-pointer"
                    onClick={() => {
                      dispatch(clearFilters())
                      dispatch(toggleTagFilter(category))
                      if (location.pathname !== "/shop") {
                        navigate("/shop");
                      }
                    }}>
                    {category}
                  </span>
                  <ul className="space-y-1 mt-2">
                    {["Topwear", "Bottomwear", "Shoes"].map((sub) => (
                      <li key={sub}>
                        <span className="cursor-pointer"
                          onClick={() => {
                            dispatch(clearFilters())
                            dispatch(toggleTagFilter([category, sub]))
                            if (location.pathname !== "/shop") {
                              navigate("/shop");
                            }
                          }}>
                          {sub}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>


        <Link to="/wishlist" className="text-black hover:text-gray-600">
          Wishlist
        </Link>

        {/* Cart */}
        <div className="relative">
          <Link to="/cart" className="text-black hover:text-gray-600">
            Cart
          </Link>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-1.5">
              {cartCount}
            </span>
          )}
        </div>

        <Link to="/login" className="text-black hover:text-gray-600">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

import { useDispatch } from "react-redux";
import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { removeFromWishlist } from "../redux/slices/wishlistSlice";
import { addToCart } from "../redux/slices/cartSlice";

function WishlistItem({ item }) {
  const dispatch = useDispatch();
  const [selectedSize, setSelectedSize] = useState(item.sizes?.[0] || "");
  const [selectedColor, setSelectedColor] = useState(item.colors?.[0] || "");

  const handleAddToCart = () => {
    toast.success("Item added to cart!");
    dispatch(addToCart({
      ...item,
      selectedSize,
      selectedColor,
    }));
  };

  return (
    <div className="flex gap-4 items-center border p-4 rounded mb-4">
      <Link to={`/product/${item.id}`}>
        <img
          src={item.image}
          alt={item.title}
          className="w-32 h-32 object-cover rounded hover:opacity-80 transition-opacity cursor-pointer"
        />
      </Link>

      <div className="flex flex-col flex-1 gap-2">
        <Link to={`/product/${item.id}`}>
          <h3 className="text-lg font-semibold  hover:opacity-80 transition-opacity cursor-pointer">
            {item.title}
          </h3>
        </Link>
        <p className="text-gray-500">₹{item.price}</p>

        {/* Size and Color Selection */}
        <div className="flex gap-4 items-center">
          {item.sizes && item.sizes.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Size:</span>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="border rounded px-2 py-1 text-sm"
              >
                {item.sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          )}

          {item.colors && item.colors.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Color:</span>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="border rounded px-2 py-1 text-sm"
              >
                {item.colors.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-2">
          <button
            onClick={handleAddToCart}
            className="px-3 py-1 bg-black text-white rounded text-sm"
          >
            Add to Cart
          </button>

          <button
            onClick={() => {dispatch(removeFromWishlist(item.id))
                             toast.success("Item removed from wishlist!");  
            }}
            className="px-3 py-1 border rounded text-sm"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default WishlistItem;

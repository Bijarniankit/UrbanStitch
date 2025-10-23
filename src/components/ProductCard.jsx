import { useSelector, useDispatch } from "react-redux";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { addToWishlist, removeFromWishlist } from "../redux/slices/wishlistSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.items);

  // Check if product is already in wishlist
  const isInWishlist = wishlistItems.some(
    (item) => item.id === product.id
  );

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
      toast.success("Item removed from wishlist!");
    } else {
      dispatch(addToWishlist(product));
      toast.success("Item added to wishlist!");
    }
  };

  return (
    <div className="ml-10">
      <div className="border p-4 rounded flex flex-col gap-2 w-65 mb-5">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-60 object-contain rounded"
          />
          <h3 className="text-lg font-semibold mt-2">{product.title}</h3>
        </Link>

        <div className="flex justify-between items-center">
          <p className="text-gray-500">₹{product.price}</p>

          <button
            onClick={handleWishlistToggle}
            className="pr-5 scale-150 transition"
          >
            {isInWishlist ? (
              <FaHeart className="text-red-500" />
            ) : (
              <FaRegHeart className="text-gray-500 hover:text-red-500" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

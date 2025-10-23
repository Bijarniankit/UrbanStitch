import { useParams } from "react-router-dom";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import toast from "react-hot-toast";
import products from "../data/products.json";
import { addToCart } from "../redux/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "../redux/slices/wishlistSlice";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
      toast.success("Item removed from wishlist!");
    } else {
      dispatch(addToWishlist(product));
      toast.success("Item added to wishlist!");
    }
  };

  if (!product) {
    return (
      <div>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-center">Product Not Found</h2>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="max-w-5xl mx-auto p-6 flex flex-col md:flex-row gap-6">
        <img
          src={product.image}
          alt={product.title}
          className="w-full md:w-1/2 h-96 object-contain rounded"
        />
        <div className="flex flex-col gap-4 md:w-1/2">
          <h2 className="text-3xl font-bold">{product.title}</h2>
          <p className="text-gray-500">{product.description}</p>
          <p className="text-2xl font-semibold">₹{product.price}</p>
          <div>
            <p className="font-semibold mb-2">Available Sizes:</p>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`border px-3 py-1 rounded cursor-pointer 
                             ${selectedSize === size ? "bg-black text-white" : "hover:bg-gray-300"}`}
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="font-semibold mb-2">Available Colors:</p>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <span
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`border px-3 py-1 rounded cursor-pointer 
                               ${selectedColor === color ? "bg-black text-white" : "hover:bg-gray-100"}`}
                >
                  {color}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-4 mt-4">
            <button
              className="px-4 py-2 bg-gray-800 text-white border rounded"
              onClick={() => {
                if (!selectedSize || !selectedColor) {
                  toast.error("Select Size and Color!");
                  return;
                }
                dispatch(addToCart({ ...product, selectedSize, selectedColor }));
                toast.success("Item added to cart!");
              }}
            >
              Add to Cart
            </button>
            <button
              onClick={handleWishlistToggle}
              className="px-4 py-2 bg-gray-800 border text-white rounded w-40 "
            >
              {isInWishlist ? (
                <span className="flex flex-row items-center justify-start gap-4 ">
                  <FaHeart className="text-red-500 scale-130" /> Wishlisted</span>
              ) : (
                <span className="flex flex-row items-center justify-start gap-4 ">
                  <FaRegHeart className="text-white hover:text-red-500 scale-130" /> Wishlist </span>
              )}
            </button>
          </div>
        </div>
      </div>


    </div>
  );
}

export default ProductDetail;

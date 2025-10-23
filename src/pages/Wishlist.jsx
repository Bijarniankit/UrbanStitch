import { useSelector } from "react-redux";
import WishlistItem from "../components/WishlistItem";

function Wishlist() {
  const wishlistItems = useSelector((state) => state.wishlist.items);

  return (
    <div>
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6">Your Wishlist</h2>

        {wishlistItems.length === 0 ? (
          <p className="text-gray-500">Your wishlist is empty.</p>
        ) : (
          <div>
            {wishlistItems.map((item) => (
              <WishlistItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;

import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

function Cart() {
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate total price
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity,0);


  return (
    

      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
        {cartItems.length === 0 ? (

          <span className="text-gray-700 flex flex-col items-center justify-center h-64">
          <p >Your cart is empty.</p>
          <Link to="/" className="underline">Shop now</Link>
          </span>
        ) : (
          <div>
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}

            <div className="flex justify-between items-center mt-6 border-t pt-4">
              <p className="text-xl font-semibold">Total: ₹{totalPrice}</p>
              <Link
                to="/checkout"
                className="px-6 py-2 bg-black text-white rounded"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>

  );
}

export default Cart;

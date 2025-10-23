
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (


      <div className="max-w-2xl mx-auto p-6 text-center">
        <h2 className="text-4xl font-bold mb-4 text-green-600">Thank you!</h2>
        <p className="text-lg mb-6">Your order has been placed successfully.</p>

        <Link
          to="/"
          className="inline-block px-6 py-2 bg-black text-white rounded"
        >
          Continue Shopping
        </Link>
      </div>

     
  );
}

export default OrderSuccess;

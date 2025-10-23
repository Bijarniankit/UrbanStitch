import { useDispatch } from "react-redux";
import { removeFromCart, increaseQuantity, decreaseQuantity } from "../redux/slices/cartSlice";
import toast from "react-hot-toast";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-4 items-center border p-4 rounded mb-4">
      <img
        src={item.image}
        alt={item.title}
        className="w-32 h-32 object-cover rounded"
      />

      <div className="flex flex-col flex-1 gap-2">
        <h3 className="text-lg font-semibold">{item.title}</h3>
        <p className="text-gray-500">₹{item.price}</p>

        <div className="flex gap-2 items-center">
          <span className="text-md font-medium">Size :
            <span className=" font-normal "> {item.selectedSize} </span>
          </span>
          <span className="text-md font-medium">Color :
            <span className="font-normal "> {item.selectedColor} </span>
          </span>
          <div className="flex items-center ml-10 gap-1">
            <button
              onClick={() => {
                dispatch(decreaseQuantity(item))
                if (item.quantity === 1) toast.success("Item removed from cart!");
              }}
              className="px-3 mr-2 border rounded"
            > − </button>

            <span className="text-sm font-medium">{item.quantity}</span>

            <button
              onClick={() => dispatch(increaseQuantity(item))}
              className="px-3 ml-2  border rounded"
            >+</button>
          </div>

        </div>


        <button
          onClick={() => {
            dispatch(removeFromCart(item.id))
            toast.success("Item removed from cart!");
          }}
          className="text-red-500 text-sm mt-1 hover:underline w-fit"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;

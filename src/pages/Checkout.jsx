import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const cartItems = useSelector((state) => state.cart.items);
  const navigate = useNavigate();
  const [address, setAddress] = useState({
    fname: "",
    lname: "",
    phone: "",
    email: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
  });

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = (e) => {
    e.preventDefault();
    console.log("Placing order for address:", address, paymentMethod);
    navigate("/order-success");
  };

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const fields = [
    {
      label: "First Name",
      name: "fname",
      type: "text",
      pattern: "^[A-Za-z ]+$",
      title: "Only alphabets and spaces allowed",
    },
    {
      label: "Last Name",
      name: "lname",
      type: "text",
      pattern: "^[A-Za-z ]+$",
      title: "Only alphabets and spaces allowed",
    },
    {
      label: "Phone",
      name: "phone",
      type: "tel",
      pattern: "^[0-9]{10}$",
      title: "Phone number must be exactly 10 digits",
    },
    {
      label: "Email",
      name: "email",
      type: "email",
    },
    {
      label: "Address Line 1",
      name: "addressLine1",
      type: "text",
    },
    {
      label: "Address Line 2",
      name: "addressLine2",
      type: "text",
      optional: true,
    },
    {
      label: "City",
      name: "city",
      type: "text",
      pattern: "^[A-Za-z ]+$",
      title: "Only alphabets and spaces allowed",
    },
    {
      label: "State",
      name: "state",
      type: "text",
      pattern: "^[A-Za-z ]+$",
      title: "Only alphabets and spaces allowed",
    },
    {
      label: "Pincode",
      name: "pincode",
      type: "tel",
      pattern: "^[0-9]{6}$",
      title: "Pincode must be exactly 6 digits",
    },
    {
      label: "Country",
      name: "country",
      type: "text",
      pattern: "^[A-Za-z ]+$",
      title: "Only alphabets and spaces allowed",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Checkout</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">
          Your cart is empty.{" "}
          
        </p>
      ) : (
        <form onSubmit={handleCheckout} className="flex flex-col gap-6">
          {/* Full Address */}
          <div className="flex flex-wrap gap-4 p-3 rounded ">
            {fields.map((field) => (
              <div
                key={field.name}
                className={`flex flex-col ${["addressLine1", "addressLine2"].includes(field.name)
                    ? "basis-full"
                    : "flex-grow basis-[calc(50%-0.5rem)]"
                  }`}
              >
                <label className="text-sm font-medium">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={address[field.name]}
                  onChange={handleAddressChange}
                  required={!field.optional}
                  pattern={field.pattern}
                  title={field.title}
                  className="border px-3 py-2 rounded mt-1"
                />
              </div>
            ))}
          </div>

          {/* Payment Method */}
          <div className="flex flex-col gap-2">
            <p className="font-semibold">Payment Method:</p>
            <label>
              <input
                type="radio"
                name="payment"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />{" "}
              Cash on Delivery
            </label>
            <label>
              <input
                type="radio"
                name="payment"
                value="UPI"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />{" "}
              UPI / Wallet
            </label>
          </div>

          {/* Total */}
          <p className="text-lg font-semibold">Total: ₹{totalPrice}</p>

          {/* Submit */}
          <div className="flex justify-end ">
            <button
              type="submit"
              className="px-6 py-2 bg-black text-white rounded"
            >
              Place Order
            </button>

          </div>
        </form>
      )}
    </div>
  );
}

export default Checkout;

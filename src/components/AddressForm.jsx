import { useState } from "react";

function AddressForm() {
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    email: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Address:", address);
    // You can dispatch to Redux or send to backend here
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg">
      {[
        { label: "Full Name", name: "name" },
        { label: "Phone Number", name: "phone" },
        { label: "Email", name: "email" },
        { label: "Address Line 1", name: "addressLine1" },
        { label: "Address Line 2", name: "addressLine2" },
        { label: "City", name: "city" },
        { label: "State", name: "state" },
        { label: "Pincode", name: "pincode" },
        { label: "Country", name: "country" },
      ].map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium text-gray-700">
            {field.label}
          </label>
          <input
            type="text"
            name={field.name}
            value={address[field.name]}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded mt-1"
          />
        </div>
      ))}

      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
      >
        Save Address
      </button>
    </form>
  );
}

export default AddressForm;

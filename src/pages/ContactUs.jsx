
import { useState } from "react";

function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submitted:", name, email, message);
    // Handle actual send later
    setName("");
    setEmail("");
    setMessage("");
  };

  return (

      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>

        <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border p-3 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            className="border p-3 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            placeholder="Your Message"
            className="border p-3 rounded h-32"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button
            type="submit"
            className="px-6 py-2 bg-black text-white rounded"
          >
            Send Message
          </button>
        </form>
      </div>

   
  );
}

export default ContactUs;

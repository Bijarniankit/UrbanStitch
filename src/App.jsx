import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProductListing from "./pages/ProductListing";
import ProductDetail from "./pages/ProductDetail";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import About from "./pages/About";
import ContactUs from "./pages/ContactUs";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<ProductListing />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/about" element={<About />} />
            <Route path="/cart" element={<ProtectedRoute> <Cart /> </ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute> <Checkout /> </ProtectedRoute>} />
            <Route path="/order-success" element={<ProtectedRoute> <OrderSuccess />  </ProtectedRoute>} />
            <Route path="/contact" element={<ProtectedRoute> <ContactUs />  </ProtectedRoute>} />
          </Routes>
        </main>

        <Footer />
      </div>


      <Toaster position="top-right" reverseOrder={false} />
    </BrowserRouter>
  );
}

export default App;

import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearFilters, toggleTagFilter } from "../redux/slices/filterSlice";

function Home() {
  const dispatch = useDispatch();

  const Genders = [
    {
      name: "Men",
      image: "https://via.placeholder.com/300x200?text=Men",
    },
    {
      name: "Women",
      image: "https://via.placeholder.com/300x200?text=Women",
    },
  ];

  const Categories = [
    {
      name: "Topwear",
      image: "https://via.placeholder.com/300x200?text=Topwear",
    },
    {
      name: "Bottomwear",
      image: "https://via.placeholder.com/300x200?text=Bottomwear",
    },
    {
      name: "Shoes",
      image: "https://via.placeholder.com/300x200?text=Shoes",
    },
  ];

  const handleCategoryClick = (category) => {
    dispatch(clearFilters());
    dispatch(toggleTagFilter(category));
  };

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative w-full h-[400px] bg-gray-800 text-white flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold mb-4">UrbanStitch</h1>
        <p className="text-lg">Style Your Wardrobe With The Latest Fashion</p>
      </div>

      {/* Gender Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Shop By Gender</h2>
        <div className="flex flex-wrap gap-6 justify-evenly ">
          {Genders.map((gender) => (
            <Link
              to="/shop"
              key={gender.name}
              onClick={() => handleCategoryClick(gender.name)}
              className="size-60 border rounded overflow-hidden shadow hover:scale-105 transition"
            >
              <img src={gender.image} alt={gender.name} className="w-full h-[180px] object-cover" />
              <div className="p-4 text-center font-semibold">{gender.name}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Category Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Shop By Category</h2>
        <div className="flex flex-wrap gap-6 justify-evenly ">
          {Categories.map((category) => (
            <Link
              to="/shop"
              key={category.name}
              onClick={() => handleCategoryClick(category.name)}
              className="w-[250px] border rounded overflow-hidden shadow hover:scale-105 transition"
            >
              <img src={category.image} alt={category.name} className="w-full h-[180px] object-cover" />
              <div className="p-4 text-center font-semibold">{category.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;

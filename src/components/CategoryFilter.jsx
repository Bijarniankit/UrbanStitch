import { useDispatch, useSelector } from "react-redux";
import { toggleTagFilter, clearFilters } from "../redux/slices/filterSlice";

function CategoryFilter() {
  const dispatch = useDispatch();
  const selectedTags = useSelector((state) => state.filter.selectedTags);

  const Gender = ["Men", "Women"];
  const categories = [ "Topwear", "Bottomwear", "Shoes"];

  return (
    <div className="w-55 p-5  h-screen overflow-y-auto text-md sticky top-0">
      <p className="font-bold text-gray-800 mb-2">Gender</p>
      <ul className="pl-3">
        {Gender.map((gen) => (
          <li key={gen}>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedTags.includes(gen)}
                onChange={() => dispatch(toggleTagFilter(gen))}
                className="cursor-pointer scale-130"
              />
              <span>{gen}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="font-bold text-gray-800 mt-4 mb-2">Category</p>
      <ul className="pl-4">
        {categories.map((cat) => (
          <li key={cat}>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedTags.includes(cat)}
                onChange={() => dispatch(toggleTagFilter(cat))}
                className="cursor-pointer scale-130"
              />
              <span>{cat}</span>
            </label>
          </li>
        ))}
      </ul>

      <button
        onClick={() => dispatch(clearFilters())}
        className="mt-5 px-4 py-2 bg-gray-800 text-white rounded"
      >
        Clear All
      </button>
    </div>
  );
}

export default CategoryFilter;

import { useDispatch, useSelector } from "react-redux";
import { setSortOrder } from "../redux/slices/filterSlice";

function SortFilter() {
  const dispatch = useDispatch();
  const sortOrder = useSelector((state) => state.filter.sortOrder);

  return (
    <div className="mb-4 flex items-center justify-end gap-3">
      <label className="font-semibold">Sort by Price:</label>
      <select
        value={sortOrder}
        onChange={(e) => dispatch(setSortOrder(e.target.value))}
        className="border px-3 py-1 rounded"
      >
        <option value="">Default</option>
        <option value="lowToHigh">Low to High</option>
        <option value="highToLow">High to Low</option>
      </select>
    </div>
  );
}

export default SortFilter;

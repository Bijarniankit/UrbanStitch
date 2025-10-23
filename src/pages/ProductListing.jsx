import { useSelector } from "react-redux";
import { useState } from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import Pagination from "../components/Pagination";

function ProductListing() {
  const selectedTags = useSelector((state) => state.filter.selectedTags);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  const genders = ["Men", "Women"];
  const categories = ["Topwear", "Bottomwear", "Shoes"];

  const selectedGenders = selectedTags.filter((tag) => genders.includes(tag));
  const selectedCategories = selectedTags.filter((tag) =>
    categories.includes(tag)
  );

  const filteredProducts = products.filter((product) => {
    const productTags = product.tags;
    const matchesGender =
      selectedGenders.length === 0 ||
      selectedGenders.some((gender) => productTags.includes(gender));

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.some((category) => productTags.includes(category));

    return matchesGender && matchesCategory;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="flex">
      <CategoryFilter />
      <div className="flex-1 p-6 border-l">
        <div className="flex flex-wrap gap-6">
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Pagination controls */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
          />
        )}
      </div>
    </div>
  );
}

export default ProductListing;

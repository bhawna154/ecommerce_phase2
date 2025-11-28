import React, { useEffect, useState } from "react";
import { fetchProducts } from "./services/api";
import ProductCard from "./components/ProductCard";
import Filters from "./components/Filters";
import Pagination from "./components/Pagination";

export default function App() {
  const [productsData, setProductsData] = useState({
    products: [],
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 20,
  });

  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    page: 1,
    limit: 20,
    category: "all",
    priceMin: undefined,
    priceMax: undefined,
    q: "",
  });

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    fetchProducts(filters)
      .then((data) => {
        if (!mounted || !data) return;
        setProductsData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

    return () => (mounted = false);
  }, [filters]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-6">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          StayEase Shop
        </h1>
        <p className="text-gray-600 mt-1 text-sm">
          Showing <span className="font-semibold">{productsData.total}</span>{" "}
          products
        </p>
      </header>

      <main className="max-w-6xl mx-auto">
        {/* Filters */}
        <div className="mb-8 bg-white/60 backdrop-blur-md p-4 rounded-xl shadow-sm">
          <Filters filters={filters} setFilters={setFilters} />
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin h-10 w-10 border-4 border-gray-400 
            border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <>
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {productsData.products.map((p) => (
                <ProductCard key={p._id} p={p} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-10">
              <Pagination
                page={productsData.page}
                totalPages={productsData.totalPages}
                setPage={(p) => setFilters((f) => ({ ...f, page: p }))}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

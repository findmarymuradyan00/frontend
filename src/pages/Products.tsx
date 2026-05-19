import { useEffect, useState } from "react";
import type { Product } from "../utils/type";
import { Axios } from "../utils/api";
import { Link } from "react-router-dom";

export const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    Axios.get<Product[]>("/products").then((response) =>
      setProducts(response.data),
    );
  }, []);

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>,productId: number) => {
    e.preventDefault();

    Axios.delete(`/products/${productId}`)
      .then(() => {
        setProducts((prev) =>
          prev.filter((product) => product.id !== productId),
        );
      })
      .catch((err) => console.log(err));
  };
  return (
    <div className="min-h-screen px-6 py-10">
      <h2 className="text-3xl font-bold text-black-800 mb-8">Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="group bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100
                        hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="h-48 overflow-hidden bg-gray-100">
              <img
                src={product.photo}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                {product.title}
              </h3>

              <p className="text-sm text-gray-500">by {product.author}</p>

              <div className="flex items-center justify-between mt-3">
                <p className="text-violet-600 font-bold text-lg">
                  ${product.price}
                </p>

                <Link
                  to={`/products/${product.id}`}
                  className="px-3 py-1 text-sm rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition"
                >
                  View
                </Link>
                <button
                  onClick={(e) => handleDelete(e, product.id)}
                  className="px-3 py-1 text-sm rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

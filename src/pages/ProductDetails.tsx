import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Product } from "../utils/type";
import { Axios } from "../utils/api";

export const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [comment, setComment] = useState<string>("");
  const [rating, setRating] = useState<number>(0);
  const [error, setError] = useState<string>("");

  const navigate = useNavigate();

  useEffect(() => {
    Axios.get<Product>(`/products/${id}`)
      .then((response) => setProduct(response.data))
      .catch(() => navigate("/"));
  }, [id, navigate]);

  const handleSubmit = () => {
    if (!comment.trim() && rating === 0) {
      setError("Please write a comment and select a rating");
      return;
    }

    if (!comment.trim()) {
      setError("Please write a comment");
      return;
    }

    if (rating === 0) {
      setError("Please select a rating");
      return;
    }

    const newComment = {
      id: Date.now(),
      name: `user${Date.now()}`,
      rating,
      text: comment,
    };

    const updatedProduct = {
      ...product!,
      comments: [newComment, ...product!.comments],
    };

    setProduct(updatedProduct);

    Axios.put(`/products/${id}`, updatedProduct);
    setComment("");
    setRating(0);
    setError("");
  };
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-14 h-14 border-4 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center px-4 py-10">
      <div className="w-full max-w-3xl space-y-6">
        {/* PRODUCT CARD (compact order style) */}
        <div className="bg-white rounded-2xl shadow-md border overflow-hidden">
          <div className="flex flex-col sm:flex-row">
            {/* Image */}
            <div className="sm:w-1/3 h-48 sm:h-auto bg-gray-100">
              <img
                src={product.photo}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="p-5 flex-1 space-y-3">
              <h1 className="text-xl font-bold text-gray-800">
                {product.title}
              </h1>

              <p className="text-sm text-gray-500">
                by{" "}
                <span className="font-medium text-gray-700">
                  {product.author}
                </span>
              </p>

              <p className="text-2xl font-bold text-violet-600">
                ${product.price}
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => navigate(-1)}
                  className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition text-sm"
                >
                  Back
                </button>

                <Link
                  className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition text-sm"
                  to={`/products/${product.id}/edit`}
                >
                  Edit
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* REVIEWS (compact like orders/comments section) */}
        <div className="bg-white rounded-2xl shadow-md border p-5 space-y-5">
          <h2 className="text-lg font-semibold text-gray-800">Reviews</h2>

          {/* Rating */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">Rate this product</p>

            <div className="flex gap-1 text-xl cursor-pointer">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  className={`transition ${
                    star <= rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          {/* Comment */}
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
            className="w-full h-20 p-3 rounded-lg border text-sm text-black focus:ring-2 focus:ring-violet-500 outline-none resize-none"
          />
          {error && (
            <p className="text-sm text-red-500 bg-red-50 border border-red-200 p-2 rounded-lg">
              {error}
            </p>
          )}
          <button
            onClick={handleSubmit}
            className="w-full py-2 rounded-lg bg-violet-600 text-white text-sm hover:bg-violet-700 transition"
          >
            Post Review
          </button>

          {/* Comments */}
          <div className="space-y-3 pt-3">
            {product.comments.map((c) => (
              <div key={c.id} className="p-3 rounded-lg bg-gray-50 border">
                <div className="flex justify-between">
                  <p className="text-sm font-medium text-gray-700">{c.name}</p>{" "}
                  <p className="text-yellow-400 text-sm">
                    {"★".repeat(c.rating)}
                    {"☆".repeat(5 - c.rating)}
                  </p>
                </div>
                <p className="text-xs text-gray-500 mt-1">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

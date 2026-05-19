import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { Axios } from "../utils/api";
import type { Product } from "../utils/type";

export const ProductEdit = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm<Product>();

  useEffect(() => {
    Axios.get<Product>(`/products/${id}`)
      .then((response) => {
        reset(response.data);
        setLoading(false);
      })
      .catch(() => navigate("/"));
  }, [id, navigate, reset]);

  const onSubmit = (data: Product) => {
    Axios.put(`/products/${id}`, {
      ...data,
     
    })
      .then(() => navigate("/"))
      .catch(console.log);
  };

  const inputClass =
    "w-full mt-1 p-2 border rounded-lg bg-white text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-violet-500 outline-none";

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white p-6 rounded-2xl shadow-md space-y-5"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Edit Product
        </h2>

        {/* Title */}
        <div>
          <label className="text-sm text-gray-600">Title</label>
          <input {...register("title")} className={inputClass} />
        </div>

        {/* Author */}
        <div>
          <label className="text-sm text-gray-600">Author</label>
          <input {...register("author")} className={inputClass} />
        </div>

        {/* Price */}
        <div>
          <label className="text-sm text-gray-600">Price</label>
          <input
            type="number"
            {...register("price", {valueAsNumber:true})}
            className={inputClass}
          />
        </div>

        {/* Photo */}
        <div>
          <label className="text-sm text-gray-600">Photo</label>
          <input {...register("photo")} className={inputClass} />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-violet-600 text-white py-2 rounded-lg hover:bg-violet-700 transition font-medium"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};
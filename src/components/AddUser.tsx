import type React from "react";
import { useContext } from "react";
import { UserContext } from "../context/context";
import { useForm } from "react-hook-form";

type FormData = {
  name: string;
  age: number;
  salary: number;
};

export const AddUser: React.FC = () => {
  const context = useContext(UserContext);

  if (!context) throw new Error("is out of provider");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    context.addUser({
      id: Date.now(),
      name: data.name,
      age: data.age,
      salary: data.salary,
    });

    reset();
  };

  return (
    <div className="container mt-4 d-flex justify-content-center">
      <div
        className="card shadow border-0 w-100"
        style={{ maxWidth: "600px" }}
      >
        <div className="card-body p-4">
          <h3 className="card-title mb-4 text-center">
            Add User
          </h3>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Name
              </label>

              <input
                type="text"
                className={`form-control ${
                  errors.name ? "is-invalid" : ""
                }`}
                placeholder="Enter name"
                {...register("name", {
                  required: "Username is required",
                })}
              />

              {errors.name && (
                <div className="invalid-feedback">
                  {errors.name.message}
                </div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Age
              </label>

              <input
                type="number"
                className={`form-control ${
                  errors.age ? "is-invalid" : ""
                }`}
                placeholder="Enter age"
                {...register("age", {
                  required: "Age is required",
                  valueAsNumber: true,
                })}
              />

              {errors.age && (
                <div className="invalid-feedback">
                  {errors.age.message}
                </div>
              )}
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Salary
              </label>

              <input
                type="number"
                className={`form-control ${
                  errors.salary ? "is-invalid" : ""
                }`}
                placeholder="Enter salary"
                {...register("salary", {
                  required: "Salary is required",
                  valueAsNumber: true,
                })}
              />

              {errors.salary && (
                <div className="invalid-feedback">
                  {errors.salary.message}
                </div>
              )}
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="btn btn-secondary px-4"
              >
                Add User
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
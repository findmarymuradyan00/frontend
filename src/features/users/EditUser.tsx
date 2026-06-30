import { useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useGetUserQuery, useUpdateUserMutation } from "./usersApiSlice"
import { useForm } from "react-hook-form"
import styles from "./EditUser.module.css"

type FormValues = {
  name: string
  surname: string
  email: string
  salary: string
}

export const EditUser = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: user, isLoading } = useGetUserQuery(id ?? "")
  const [updateUser] = useUpdateUserMutation()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: "", surname: "", email: "", salary: "" },
  })

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        surname: user.surname,
        email: user.email,
        salary: user.salary,
      })
    }
  }, [user, reset])

  const onSubmit = handleSubmit((data: FormValues) => {
    if (!id) return
    void updateUser({ id, ...data })
    void navigate("/")
  })

  if (isLoading) return <p>Loading...</p>

  return (
    <div className={styles.container}>
      <h2>Edit User</h2>
      <form onSubmit={e => void onSubmit(e)} className={styles.form}>
        <label>
          Name
          <input {...register("name", { required: "Name is required" })} />
          {errors.name && <span className={styles.error}>{errors.name.message}</span>}
        </label>
        <label>
          Surname
          <input {...register("surname", { required: "Surname is required" })} />
          {errors.surname && (
            <span className={styles.error}>{errors.surname.message}</span>
          )}
        </label>
        <label>
          Email
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid email format",
              },
            })}
          />
          {errors.email && (
            <span className={styles.error}>{errors.email.message}</span>
          )}
        </label>
        <label>
          Salary
          <input {...register("salary", { required: "Salary is required" })} />
          {errors.salary && (
            <span className={styles.error}>{errors.salary.message}</span>
          )}
        </label>
        <button type="submit">Save</button>
      </form>
    </div>
  )
}

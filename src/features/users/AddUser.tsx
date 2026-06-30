import { useNavigate } from "react-router-dom"
import { useAddUserMutation } from "./usersApiSlice"
import { useForm } from "react-hook-form"
import styles from "./AddUser.module.css"

type FormValues = {
  name: string
  surname: string
  email: string
  salary: string
}

export const AddUser = () => {
  const navigate = useNavigate()
  const [addUser] = useAddUserMutation()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: "", surname: "", email: "", salary: "" },
  })

  const onSubmit = handleSubmit(data => {
    void addUser(data)
    void navigate("/")
  })

  return (
    <div className={styles.container}>
      <h2>Add User</h2>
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
        <button type="submit">Add</button>
      </form>
    </div>
  )
}

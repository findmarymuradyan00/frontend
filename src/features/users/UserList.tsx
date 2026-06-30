import { useState } from "react"
import { Link } from "react-router-dom"
import { useGetUsersQuery, useDeleteUserMutation, usePrefetch } from "./usersApiSlice"
import styles from "./UserList.module.css"

const PAGE_LIMIT = 4

export const UserList = () => {
  const [page, setPage] = useState(1)
  const { isLoading, isFetching, data } = useGetUsersQuery({ page, limit: PAGE_LIMIT })
  const [deleteUser] = useDeleteUserMutation()
  const prefetchUsers = usePrefetch("getUsers")

  const users = data?.data ?? []
  const total = data?.total ?? 0
  const totalPages = Math.ceil(total / PAGE_LIMIT)
  const hasNext = page < totalPages

  const handleDelete = (id: string) => {
    void deleteUser(id)
  }

  const handleNext = () => setPage(p => p + 1)
  const handlePrev = () => setPage(p => p - 1)

  if (isLoading) return <p>Loading...</p>

  return (
    <div className={styles.container}>
      <h2>Users</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Surname</th>
            <th>Email</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.surname}</td>
              <td>{user.email}</td>
              <td>{user.salary}</td>
              <td className={styles.actions}>
                <Link to={`/users/edit/${user.id}`}>Edit</Link>
                <button onClick={() => { handleDelete(user.id) }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.pagination}>
        <button disabled={page <= 1} onClick={handlePrev}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={!hasNext}
          onClick={handleNext}
          onMouseEnter={() => {
            if (hasNext) {
              prefetchUsers({ page: page + 1, limit: PAGE_LIMIT })
            }
          }}
        >
          {isFetching ? "Loading..." : "Next"}
        </button>
      </div>
    </div>
  )
}

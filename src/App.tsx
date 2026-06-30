import { Outlet, Link } from "react-router-dom"
import styles from "./App.module.css"

export const App = () => (
  <div>
    <nav className={styles.nav}>
      <Link to="/">Home</Link>
      <Link to="/users/add">Add User</Link>
    </nav>
    <Outlet />
  </div>
)

import { createBrowserRouter } from "react-router-dom"
import { App } from "../App"
import { UserList } from "../features/users/UserList"
import { AddUser } from "../features/users/AddUser"
import { EditUser } from "../features/users/EditUser"

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <UserList /> },
      { path: "users/add", element: <AddUser /> },
      { path: "users/edit/:id", element: <EditUser /> },
    ],
  },
])
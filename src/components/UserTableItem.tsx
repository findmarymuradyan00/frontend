import { useContext } from "react";
import { UserContext } from "../context/context";
import type { User } from "../context/types";

type Props = {
  user: User;
};

export const UserTableItem: React.FC<Props> = ({ user }) => {
  const context = useContext(UserContext);

  if (!context) throw new Error("is out of provider");

  return (
    <tr>
      <td>{user.name}</td>

      <td>{user.age}</td>

      <td>${user.salary}</td>

      <td>
        <div className="action-buttons">
          <button
            className="btn btn-success btn-sm px-2 py-1"
            onClick={() => context.salaryUp(user.id)}
          >
            Up
          </button>

          <button
            className="btn btn-warning btn-sm px-2 py-1"
            onClick={() => context.salaryDown(user.id)}
          >
            Down
          </button>

          <button
            className="btn btn-danger btn-sm px-2 py-1"
            onClick={() => context.deleteUser(user.id)}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};
import type React from "react";
import { useContext } from "react";
import { UserContext } from "../context/context";
import type { User } from "../context/types";

type Props = {
  user: User;
};

export const UserGridItem: React.FC<Props> = ({ user }) => {
  const context = useContext(UserContext);

  if (!context) throw new Error("out of provider");

  return (
    <div className="col-lg-3 col-md-4 col-sm-6">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{user.name}</h5>

          <p className="card-text mb-1">
            <strong>Age:</strong> {user.age}
          </p>

          <p className="card-text">
            <strong>Salary:</strong> ${user.salary}
          </p>

          <div className="action-buttons mt-3 justify-content-start flex-wrap">
            <button
              className="btn btn-success btn-sm"
              onClick={() => context.salaryUp(user.id)}
            >
              Up
            </button>

            <button
              className="btn btn-warning btn-sm"
              onClick={() => context.salaryDown(user.id)}
            >
              Down
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => context.deleteUser(user.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
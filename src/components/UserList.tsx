import type React from "react";
import { useContext, useState } from "react";
import { UserContext } from "../context/context";
import { UserTableItem } from "./UserTableItem";
import { UserGridItem } from "./UserGridItem";

export const UserList: React.FC = () => {
  const context = useContext(UserContext);

  if (!context) throw new Error("out of provider");

  const [isGrid, setIsGrid] = useState(false);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>User List</h3>

        <button
          className="btn btn-secondary btn-sm"
          onClick={() => setIsGrid(!isGrid)}
        >
          {isGrid ? "Show Table" : "Show Grid"}
        </button>
      </div>

      {isGrid ? (
        <div className="row g-3">
          {context.users.map((user) => (
            <UserGridItem key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered table-hover shadow-sm align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th style={{ width: "25%" }}>Name</th>
                <th style={{ width: "15%" }}>Age</th>
                <th style={{ width: "20%" }}>Salary</th>
                <th style={{ width: "40%" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {context.users.map((user) => (
                <UserTableItem
                  key={user.id}
                  user={user}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
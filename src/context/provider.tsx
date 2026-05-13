import type React from "react";
import { useState } from "react";
import type { User } from "./types";
import { UserContext } from "./context";

type Props = {
  children: React.ReactNode;
};

export const TodoService: React.FC<Props> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([
    { id: 101, name: "Karine", age: 17, salary: 30000 },
    { id: 102, name: "Ashot", age: 43, salary: 45000 },
    { id: 103, name: "Vardges", age: 67, salary: 12999 },
    { id: 104, name: "Karen", age: 32, salary: 899999 },
    { id: 105, name: "Narine", age: 36, salary: 54800 },
    { id: 106, name: "Siranush", age: 75, salary: 366363 },
  ]);

  const addUser = (data: User) => {
    const newId = Date.now();
    setUsers([{ ...data, id: newId }, ...users]);
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const salaryUp = (id: number) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? { ...user, salary: user.salary + 5000 }
          : user
      )
    );
  };

  const salaryDown = (id: number) => {
    setUsers(
      users.map((user) =>
        user.id === id && user.salary >= 5000
          ? { ...user, salary: user.salary - 5000 }
          : user
      )
    );
  };

  return (
    <UserContext.Provider
      value={{ users, addUser, deleteUser, salaryUp, salaryDown }}
    >
      {children}
    </UserContext.Provider>
  );
};
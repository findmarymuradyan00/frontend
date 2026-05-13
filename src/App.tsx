import { AddUser } from "./components/AddUser";
import { UserList } from "./components/UserList";
import { TodoService } from "./context/provider";
import "./App.css";

export default function App() {
  return (
    <TodoService>
      <div className="app-container">
        <div className="sidebar">
          <AddUser />
        </div>
        <div className="content">
          <UserList />
        </div>
      </div>
    </TodoService>
  );
}
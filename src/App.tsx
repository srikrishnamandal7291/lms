import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import UserList from "./pages/Users/UserList";

function App() {
  return (
    <div>

      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px" }}>
          <UserList />
        </div>
      </div>

    </div>
  );
}

export default App;
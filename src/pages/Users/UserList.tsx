function UserList() {
  return (
    <div>
      <h2>User List</h2>

      <button>Add User</button>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John</td>
            <td>john@gmail.com</td>
            <td>
              <button>Edit</button>
              <button>Delete</button>
            </td>
          </tr>
        </tbody>

      </table>
    </div>
  );
}

export default UserList;
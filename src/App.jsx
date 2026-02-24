 import { useState, useEffect } from "react";
function App() {
const [users, setUsers] = useState([]);
useEffect(() => {
fetch("https://jsonplaceholder.typicode.com/users")
.then((res) => res.json())
.then((data) => setUsers(data));
}, []);
return (
<>
<div className="container">
<h1 className="title">User List</h1>
<div className="user-list">
{users.map((user) => (
<div key={user.id} className="user">
<p><strong>Name:</strong> {user.name}</p>
<p><strong>Email:</strong> {user.email}</p>
</div>
))}
</div>
</div>
</>
);
}
export default App;
 
import { useState, useEffect } from "react";

const HooksInFunctional = () => {
    const [users, setUser] = useState([]);

    useEffect(() => {
        console.log("Component has mounted or updated");
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then(response => response.json())
            .then(data => setUser(data))
            .catch(error => console.error("Error fetching data:", error));
         // Example of fetching data on mount/update
        return () => {  
            console.log("Component will unmount");
        };
    }, []); // Dependency array to control when the effect runs

    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th> 
                    <th>Title</th>
                    <th>Completed</th>
                </tr>
            </thead>
            <tbody>
                {users.map(user => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.title}</td>
                        <td>{user.completed ? "Yes" : "No"}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
export default HooksInFunctional;

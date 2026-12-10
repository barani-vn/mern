
import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Tasks() {

    const [taskData, setTaskData] = useState([]);

    useEffect(() => {
        axiosInstance.get("/todos")
            .then((response) => setTaskData(response.data))
            .catch((error) => console.error("Error fetching tasks:", error));
    }, []);

    return (
        <div>
            <h1>My Tasks</h1>

            {taskData.slice(0, 10).map(task => (
                <div key={task.id}>
                    <h3>{task.title}</h3>
                    <p>{task.completed ? "Completed" : "Pending"}</p>
                </div>
            ))}
        </div>
    );
}

export default Tasks;

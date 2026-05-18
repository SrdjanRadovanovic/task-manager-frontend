import { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask, updateStatus } from "./api/tasksApi";
import Auth from "./components/Auth";

type Task = {
  id: number;
  title: string;
  status: string;
};

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if(token) {
      setIsAuthenticated(true);
    }
  }, []);

 useEffect(() => {
  if (!isAuthenticated) return;
  const token = localStorage.getItem("token");

  setLoading(true);
  setError("");

  fetch("http://localhost:3000/tasks", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  .then((res) => {
    if(!res.ok) {
      throw new Error("Failed to fetch tasks");
    }
    return res.json();
  })
  .then((data) => {
    console.log("TASKS:", data);
    setTasks(data);
  })
  .catch(() => {
    setError("Failed to load tasks");
  })
  .finally(() => {
    setLoading(false);
  });
 }, [isAuthenticated]);

  // return (
  //   <div>
  //     <h1 className="text-4xl font-bold text-blue-500">Task Manager</h1>
  //     {!isAuthenticated ? (
  //       <Auth onLogin={() => setIsAuthenticated(true)} />
  //     ) : (
  //       <>
  //         <div>
  //           <input
  //             value={newTask}
  //             onChange={(e) => setNewTask(e.target.value)}
  //             placeholder="New task"
  //           />
  //           <button
  //             onClick={async () => {
  //               if(!newTask) return;

  //               const created = await createTask(newTask);

  //               setTasks((prev) => [...prev, created]);

  //               setNewTask("");
  //             }}
  //           >
  //             Add Task
  //           </button>
  //         </div>
  //         {loading && <p>Loading...</p>}
  //         {error && <p>{error}</p>}
  //         <ul>
  //           {Array.isArray(tasks) &&
  //             tasks.map((task) => (
  //               <li key={task.id}>{task.title} - {task.status}
  //               <button onClick={async () => {
  //                 const newStatus = task.status === "OPEN" ? "DONE" : "OPEN";
  //                 const updated = await updateStatus(task.id, newStatus);
  //                 setTasks((prev) => prev.map((t) => t.id === task.id ? {...t, status: updated.status} : t ));
  //               }}>
  //                 Toggle Status
  //               </button>
  //               <button onClick={async () => {
  //                 await deleteTask(task.id);
  //                 setTasks((prev) => prev.filter((t) => t.id !== task.id));
  //               }}
  //               >
  //                 Delete
  //               </button>
  //               </li>
  //           ))}
  //         </ul>
  //         <button
  //           onClick={() => {
  //             localStorage.removeItem("token");
  //             setIsAuthenticated(false);
  //             setTasks([]);
  //           }}
  //         >
  //         Logout
  //         </button>
  //       </>
  //     )}
  //   </div>
  // );

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4x1 font-bold mb-8 text-center text-gray-800">
          <p className="text-center text-gray-500 mb-8">
            Manage your daily tasks efficiently
          </p>
        </h1>
        {!isAuthenticated ? (
          <Auth onLogin={() => setIsAuthenticated(true)} />
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-grey-700">
                Your Tasks
              </h2>
              <button onClick={() => {
                localStorage.removeItem("token");
                setIsAuthenticated(false);
                setTasks([]);
              }}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            </div>

            <div className="flex gap-3 mb-6">
              <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Enter new task..."
              className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
              onClick={async () => {
                if(!newTask) return;
                try {
                  setLoading(true);
                  setError("");
                  const created = await createTask(newTask);
                  setTasks((prev) => [...prev, created]);
                  setNewTask("");
                } catch {
                  setError("Failed to create task");
                } finally {
                  setLoading(false);
                }
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition"
              >
                Add
              </button>
            </div>
            {loading && (
              <p className="text-gray-500 mb-4">
                Loading...
              </p>
            )}

            {error && (
              <p className="text-red-500 mb-4">
                {error}
              </p>
            )}

            <ul className="space-y-3">
              {tasks.map((task) => (
                <li
                key={task.id}
                className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl p-4"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {task.title}
                    </p>
                    <span
                    className={`text-sm font-semibold ${
                      task.status === "DONE"
                      ? "text-green-600"
                      : "text-yellow-600"
                    }`}
                    >
                      {task.status}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button onClick={async () => {
                      const newStatus = 
                      task.status === "OPEN"
                      ? "DONE"
                      : "OPEN";

                      const updated = await updateStatus (
                        task.id,
                        newStatus
                      );

                      setTasks((prev) => 
                      prev.map((t) =>
                      t.id === task.id
                    ? {
                      ...t,
                      status: updated.status,
                      }
                      : t
                    )
                    );
                    }}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg transition"
                    >
                      Toggle
                    </button>
                    <button
                    onClick={async () => {
                      await deleteTask(task.id);
                      setTasks((prev) => 
                      prev.filter(
                        (t) => t.id !== task.id
                      )
                    );
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
);
}

export default App;


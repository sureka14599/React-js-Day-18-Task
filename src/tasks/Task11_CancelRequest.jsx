import axios from "axios";

const Task11_CancelRequest = () => {
  const controller = new AbortController();

  const startRequest = () => {
    axios.get("https://jsonplaceholder.typicode.com/users", {
      signal: controller.signal,
    });
  };

  return (
    <div className="card">
      <h2>Task 11: Cancel Request</h2>
      <button onClick={startRequest}>Start</button>
      <button onClick={() => controller.abort()}>Cancel</button>
    </div>
  );
};

export default Task11_CancelRequest;

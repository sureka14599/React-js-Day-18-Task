import { useEffect, useState } from "react";
import axios from "axios";

const Task5_LoadingState = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(() => setLoading(false));
  }, []);

  return (
    <div className="card">
      <h2>Task 5: Loading State</h2>
      {loading ? "Loading..." : "Data Loaded"}
    </div>
  );
};

export default Task5_LoadingState;

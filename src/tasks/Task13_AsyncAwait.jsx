import { useEffect } from "react";
import axios from "axios";

const Task13_AsyncAwait = () => {
  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/users/1"
      );
      console.log(res.data);
    };
    fetchData();
  }, []);

  return (
    <div className="card">
      <h2>Task 13: Async / Await</h2>
    </div>
  );
};

export default Task13_AsyncAwait;

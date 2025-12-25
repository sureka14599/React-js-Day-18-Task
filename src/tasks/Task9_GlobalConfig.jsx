import axiosInstance from "../api/axiosConfig";

const Task9_GlobalConfig = () => {
  axiosInstance.get("/users/1");
  return (
    <div className="card">
      <h2>Task 9: Global Axios Config</h2>
    </div>
  );
};

export default Task9_GlobalConfig;

import axios from "axios";

const Task4_ErrorHandling = () => {
  const handleError = async () => {
    try {
      await axios.get("https://wrong-url.com");
    } catch {
      alert("API Error Occurred");
    }
  };

  return (
    <div className="card">
      <h2>Task 4: Error Handling</h2>
      <button onClick={handleError}>Trigger Error</button>
    </div>
  );
};

export default Task4_ErrorHandling;

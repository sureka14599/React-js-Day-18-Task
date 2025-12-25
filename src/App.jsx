import "./styles.css";

import Task1 from "./tasks/Task1_AxiosIntro";
import Task2 from "./tasks/Task2_InstallAxios";
import Task3 from "./tasks/Task3_GetUsers";
import Task4 from "./tasks/Task4_ErrorHandling";
import Task5 from "./tasks/Task5_LoadingState";
import Task6 from "./tasks/Task6_PostUser";
import Task7 from "./tasks/Task7_PutUser";
import Task8 from "./tasks/Task8_DeleteUser";
import Task9 from "./tasks/Task9_GlobalConfig";
import Task10 from "./tasks/Task10_Interceptors";
import Task11 from "./tasks/Task11_CancelRequest";
import Task12 from "./tasks/Task12_RetryRequest";
import Task13 from "./tasks/Task13_AsyncAwait";

function App() {
  return (
    <div>
      <h1>Day-18 Axios Tasks</h1>
      <Task1 /><Task2 /><Task3 /><Task4 /><Task5 />
      <Task6 /><Task7 /><Task8 /><Task9 /><Task10 />
      <Task11 /><Task12 /><Task13 />
    </div>
  );
}

export default App;

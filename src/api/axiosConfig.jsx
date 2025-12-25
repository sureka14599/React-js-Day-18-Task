import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use((req) => {
  console.log("Request:", req.url);
  return req;
});

axiosInstance.interceptors.response.use(
  (res) => res,
  async (error) => {
    const config = error.config;
    config.__retryCount = config.__retryCount || 0;

    if (config.__retryCount < 2) {
      config.__retryCount += 1;
      return axiosInstance(config);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

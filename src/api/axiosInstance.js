import axios from "axios";

const axiosInstance = axios.create({
    baseURL:"https://bikes-server-0g7m.onrender.com",
    timeout:10000,
});

export default axiosInstance;
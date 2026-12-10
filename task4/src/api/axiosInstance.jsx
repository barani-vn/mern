
import axios from "axios";

const allowedDomains = [
    "jsonplaceholder.typicode.com"
];

const axiosInstance = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
});

axiosInstance.interceptors.request.use((config) => {

    const url = new URL(config.url, config.baseURL);

    if (!allowedDomains.includes(url.hostname)) {
        return Promise.reject(new Error("Domain not allowed"));
    }

    if (url.protocol !== "https:") {
        return Promise.reject(new Error("Only HTTPS allowed"));
    }

    return config;
});

export default axiosInstance;

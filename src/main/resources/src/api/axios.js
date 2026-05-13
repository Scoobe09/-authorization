import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:8081/api/v1",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

export function setAuthHeader(token) {
    if (token) {
        axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
    }
}

export function clearAuthHeader() {
    delete axiosInstance.defaults.headers.common.Authorization;
}

export default axiosInstance;
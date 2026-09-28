import axios from "axios";

const token = localStorage.getItem("token");

const api = axios.create({
        baseURL: "http://192.168.3.249:8080/"
    });

export const authAPi = axios.create({
        baseURL: "http://192.168.3.249:8080/",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

export default api;
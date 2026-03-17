import axios from "axios";
import Cookies from "js-cookie";
export const useAxios = () => {
    const request = ({ url, method = "GET", body, param }) => {
        return axios({
            url: `${import.meta.env.VITE_BASE_URL}/${url}`,
            method,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${Cookies.get("token")}`,
            },
            data: body,
            params: {
                access_token: "64eecf3b54abde61153d1fd3",
                ...param,
            },
        })
            .then((res) => res.data)
            .catch((error) => {
            console.error("Server xatosi:", error.response?.data);
            throw error;
        });
    };
    return request;
};

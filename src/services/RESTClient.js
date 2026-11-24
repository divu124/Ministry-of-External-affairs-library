import axios from "axios"

export const axiosApi = axios.create({
    baseURL: "http://localhost:8080/"
})

export const axiosRefreshApi = axios.create({
    baseURL: "http://localhost:8080/"
})

export default class RESTClient {
    static async get(action, params) {
        return await axiosApi.get(action, params);
    }

    static async post(action, params) {
        return await axiosApi.post(action, params);
    }

    static async postFormData(action, param) {
        return axiosApi.post(action, param, { headers: { "Content-Type": "multipart/form-data" } });
    }

    static async put(action, params) {
        return await axiosApi.put(action, params);
    }

    static async patch(action, params) {
        return await axiosApi.patch(action, params);
    }

    static async delete(action, params) {
        return await axiosApi.delete(action, params);
    }

    static async getBlob(action) {
        const response = await axiosApi.get(action, {
            responseType: "blob",
            timeout: 30000,
        });
        return response;
    }
}
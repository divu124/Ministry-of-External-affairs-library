import axios from "axios"

export const axiosApi = axios.create({
    baseURL: "http://localhost:8080/",
    withCredentials: true
})

export const axiosRefreshApi = axios.create({
    baseURL: "http://localhost:8080/",
    withCredentials: true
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

// Request interceptor — nothing to inject, cookies are automatic
axiosApi.interceptors.request.use(config => config);

// Response interceptor — retry on 403 using cookie-based refresh
axiosApi.interceptors.response.use(
    response => response,
    async (error) => {
        const originalRequest = error.config;
        const { response } = error;
        let isAuthError = response?.status === 403 || response?.status === 401;
        const isRefreshCall = originalRequest.url?.includes("auth/refreshToken");
        const isAuthenticateCall = originalRequest.url?.includes("auth/authenticate");

        if (isRefreshCall || isAuthenticateCall) {
            return Promise.reject(error);
        }

        if (isAuthError && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                // Backend reads refresh_token cookie itself — no token in body needed
                await axiosRefreshApi.post("/auth/refreshToken");
                // New access_token cookie is now set by backend; retry original request
                return axiosApi(originalRequest);
            } catch (refreshError) {
                window.location.href = "/";
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);
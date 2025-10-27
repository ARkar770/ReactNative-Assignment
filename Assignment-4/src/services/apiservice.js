import defaultAxios from "./axiosConfig";

export const ApiService = {
    post: (url, data, config = {}) => defaultAxios.post(url, data, config),

    put: (url, data, config = {}) => defaultAxios.put(url, data, config),

    delete: (url, config = {}) => defaultAxios.delete(url, config),

    get: (url, config = {}) => defaultAxios.get(url, config),
};

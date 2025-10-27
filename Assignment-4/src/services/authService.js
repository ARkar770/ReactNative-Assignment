import { ApiService } from "./apiservice";

export const AuthService = {
    login: async (data) => ApiService.post("auth/login", data),
    logout: async () => ApiService.post("auth/logout"),
};

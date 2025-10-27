import { ApiService } from "./apiservice";

export const UserService = {
    getAllUsers: async () => ApiService.get("users"),
    createUser: async (data) => ApiService.post("users", data),
    deleteUser: async (id) => ApiService.delete(`users/${id}`),
};

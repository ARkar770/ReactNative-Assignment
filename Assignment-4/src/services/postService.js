import { ApiService } from "./apiservice";

export const PostService = {
  getAll: () => ApiService.get("posts"),
  create: (data) => ApiService.post("posts", data),
  delete: (id) => ApiService.delete(`posts/${id}`),
};

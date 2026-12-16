import type { User } from "../models/user";
import { axiosInstance, type APIResponseData } from "./api";

export type UsersResponseData = {
  items: User[],
  totalCount: number,
  error: string,
};

export const usersAPI = {
  getUsers(currentPage: number = 1, pageSize: number = 10) {
    return axiosInstance
      .get<UsersResponseData>(`users?page=${currentPage}&count=${pageSize}`)
      .then(response => response.data);
  },
};

export const followAPI = {
  follow(userId: string) {
    return axiosInstance
      .post<APIResponseData>(`follow/${userId}`, {})
      .then(response => response.data);
  },
  unfollow(userId: string) {
    return axiosInstance
      .delete<APIResponseData>(`follow/${userId}`)
      .then(response => response.data);
  },
};

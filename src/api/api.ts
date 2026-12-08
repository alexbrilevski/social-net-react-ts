import axios from "axios";
import type { User, UserPhotos } from "../models/user";
import type { ProfileType } from "../models/profile";

const axiosInstance = axios.create({
  baseURL: "https://social-network.samuraijs.com/api/1.0/",
  withCredentials: true,
  headers: {
    "API-KEY": "07a6853a-00ae-46be-89bd-7635822fedbc",
  },
});


export type APIResponseData<T = {}> = {
  data: T,
  resultCode: number,
  messages: Array<string>,
};

type UsersResponseData = {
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

type ProfileResponseData = ProfileType;

export const profileAPI = {
  getUserProfile(userId: number) {
    return axiosInstance
      .get<ProfileResponseData>(`profile/${userId}`)
      .then(response => response.data);
  },
  getUserStatus(userId: number) {
    return axiosInstance
      .get<string>(`profile/status/${userId}`)
      .then(response => response.data);
  },
  updateUserStatus(status: string) {
    return axiosInstance
      .put<APIResponseData>("profile/status", { status })
      .then(response => response.data);
  },
  saveUserAvatar(photoFile: File) {
    const requestData = new FormData();
    requestData.append("image", photoFile);

    return axiosInstance
      .put<APIResponseData<{ photos: UserPhotos }>>(
        "profile/photo",
        requestData,
        {headers: {"Content-type": "multipart/form-data"}},
      )
      .then(response => response.data);
  },
  saveUserProfile(profile: ProfileType) {
    return axiosInstance
      .put<APIResponseData>("profile", profile)
      .then(response => response.data);
  },
};

type AuthResponseData = {
    id: number,
    email: string,
    login: string,
  };

export const authAPI = {
  me() {
    return axiosInstance
      .get<APIResponseData<AuthResponseData>>("auth/me")
      .then(response => response.data);
  },
  login(
    email: string, 
    password: string, 
    rememberMe: boolean = false, 
    captcha: string | null = null,
  ) {
    return axiosInstance
      .post<APIResponseData<{userId: number}>>(
        "auth/login", 
        { email, password, rememberMe, captcha }
      )
      .then(response => response.data);
  },
  logout() {
    return axiosInstance
      .delete<APIResponseData>("auth/login")
      .then(response => response.data);
  },
};

export const securityAPI = {
  getCaptchaUrl() {
    return axiosInstance
      .get<{ url: string }>("security/get-captcha-url")
      .then(response => response.data);
  },
};

export const followAPI = {
  follow(userId: number) {
    return axiosInstance
      .post<APIResponseData>(`follow/${userId}`, {})
      .then(response => response.data);
  },
  unfollow(userId: number) {
    return axiosInstance
      .delete<APIResponseData>(`follow/${userId}`)
      .then(response => response.data);
  },
};

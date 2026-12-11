import type { ProfileType } from "../models/profile";
import type { UserPhotos } from "../models/user";
import { axiosInstance, type APIResponseData } from "./api";

type ProfileResponseData = ProfileType;

export const profileAPI = {
  getUserProfile(userId: number) {
    return axiosInstance
      .get<ProfileResponseData>(`profile/${userId}`)
      .then((response) => response.data);
  },
  getUserStatus(userId: number) {
    return axiosInstance
      .get<string>(`profile/status/${userId}`)
      .then((response) => response.data);
  },
  updateUserStatus(status: string) {
    return axiosInstance
      .put<APIResponseData>("profile/status", { status })
      .then((response) => response.data);
  },
  saveUserAvatar(photoFile: File) {
    const requestData = new FormData();
    requestData.append("image", photoFile);

    return axiosInstance
      .put<
        APIResponseData<{ photos: UserPhotos }>
      >("profile/photo", requestData, { headers: { "Content-type": "multipart/form-data" } })
      .then((response) => response.data);
  },
  saveUserProfile(profile: ProfileType) {
    return axiosInstance
      .put<APIResponseData>("profile", profile)
      .then((response) => response.data);
  },
};

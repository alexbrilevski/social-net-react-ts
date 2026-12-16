import { axiosInstance, type APIResponseData, type ResultCodeValue } from "./api";

export type AuthMeResponseData = {
    id: string,
    email: string,
    login: string,
  };

export const authAPI = {
  me() {
    return axiosInstance
      .get<APIResponseData<AuthMeResponseData>>("auth/me")
      .then(response => response.data);
  },
  login(
    email: string, 
    password: string, 
    rememberMe: boolean = false, 
    captcha: string | null = null,
  ) {
    return axiosInstance
      .post<APIResponseData<{userId: string}, ResultCodeValue>>(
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

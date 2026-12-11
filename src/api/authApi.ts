import { axiosInstance, type APIResponseData } from "./api";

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

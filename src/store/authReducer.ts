import { stopSubmit } from "redux-form";
import type { RootThunk } from "./store";
import { authAPI } from "../api/authApi";
import { profileAPI } from "../api/profileApi";
import { securityAPI } from "../api/securityApi";
import { ResultCode } from "../api/api";

const AUTH_ACTIONS = {
  SET_AUTH_USER_DATA: "social-net/auth/SET_AUTH_USER_DATA",
  SET_AUTH_USER_PROFILE_DATA: "social-net/auth/SET_AUTH_USER_PROFILE_DATA",
  SET_CAPTCHA_URL: "social-net/auth/SET_CAPTCHA_URL",
} as const;

export type AuthInitState = typeof initState;

export type AuthAction =
  | ReturnType<typeof setAuthUserData>
  | ReturnType<typeof setAuthUserProfileData>
  | ReturnType<typeof setCaptchaUrl>;

const initState = {
  userId: null as number | null,
  email: null as string | null,
  login: null as string | null,
  fullName: null as string | null,
  photo: null as string | null,
  isAuth: false,
  captchaUrl: null as string | null,
};

export const authReducer = (
  state: AuthInitState = initState,
  action: AuthAction,
): AuthInitState => {
  switch (action.type) {
    case AUTH_ACTIONS.SET_AUTH_USER_DATA:
    case AUTH_ACTIONS.SET_AUTH_USER_PROFILE_DATA:
    case AUTH_ACTIONS.SET_CAPTCHA_URL:
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};

// Action Creators
export const setAuthUserData = (
  userId: number | null,
  email: string | null,
  login: string | null,
  isAuth: boolean,
) => {
  return {
    type: AUTH_ACTIONS.SET_AUTH_USER_DATA,
    payload: { userId, email, login, isAuth },
  };
};

export const setAuthUserProfileData = (fullName: string, photo: string) => {
  return {
    type: AUTH_ACTIONS.SET_AUTH_USER_PROFILE_DATA,
    payload: { fullName, photo },
  };
};

export const setCaptchaUrl = (captchaUrl: string) => {
  return {
    type: AUTH_ACTIONS.SET_CAPTCHA_URL,
    payload: { captchaUrl },
  };
};

// Thunk Creators
export const getAuthUserData = (): RootThunk => async (dispatch) => {
  const data = await authAPI.me();
  if (data.resultCode === ResultCode.Success) {
    const { id, email, login } = data.data;
    dispatch(setAuthUserData(id, email, login, true));
    const authUserProfile = await profileAPI.getUserProfile(id);
    if (authUserProfile) {
      dispatch(
        setAuthUserProfileData(
          authUserProfile.fullName,
          authUserProfile.photos.small ?? "",
        ),
      );
    }
  }
};

export const login = (
  email: string,
  password: string,
  rememberMe: boolean,
  captcha: string,
): RootThunk => {
  return async (dispatch) => {
    const data = await authAPI.login(email, password, rememberMe, captcha);
    if (data.resultCode === ResultCode.Success) {
      dispatch(getAuthUserData());
    } else {
      if (data.resultCode === ResultCode.CaptchaIsRequired) {
        dispatch(getCaptchaUrl());
      }

      const message =
        data.messages.length > 0 ? data.messages[0] : "Some error";
      dispatch(stopSubmit("signInForm", { _error: message }));
    }
  };
};

export const logout = (): RootThunk => async (dispatch) => {
  const data = await authAPI.logout();
  if (data.resultCode === ResultCode.Success) {
    dispatch(setAuthUserData(null, null, null, false));
  }
};

export const getCaptchaUrl = (): RootThunk => async (dispatch) => {
  let data = await securityAPI.getCaptchaUrl();
  dispatch(setCaptchaUrl(data.url));
};

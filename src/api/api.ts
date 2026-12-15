import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://social-network.samuraijs.com/api/1.0/",
  withCredentials: true,
  headers: {
    "API-KEY": "07a6853a-00ae-46be-89bd-7635822fedbc",
  },
});

export const ResultCode = {
  Success: 0,
  Error: 1,
  CaptchaIsRequired: 10,
} as const;

export type ResultCodeValue = (typeof ResultCode)[keyof typeof ResultCode];

type CommonResultCode = typeof ResultCode.Success | typeof ResultCode.Error;

export type APIResponseData<
  D = {},
  RC extends ResultCodeValue = CommonResultCode,
> = {
  data: D,
  resultCode: RC,
  messages: Array<string>,
};

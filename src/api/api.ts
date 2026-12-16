import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api/1.0/",
  withCredentials: true,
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

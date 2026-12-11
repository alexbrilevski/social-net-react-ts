import { stopSubmit } from "redux-form";
import type { ProfileType } from "../models/profile";
import type { UserPhotos } from "../models/user";
import { generateId } from "../utils/helpers";
import type { RootThunk } from "./store";
import { ResultCode } from "../api/api";
import { profileAPI } from "../api/profileApi";
import { setAppError } from "./appReducer";

const DUMMY_POSTS = [
  { id: "p1", postText: "Some text 1", likesCount: 2 },
  { id: "p2", postText: "Some text 2", likesCount: 15 },
  { id: "p3", postText: "Some text 3", likesCount: 1 },
  { id: "p4", postText: "Some text 4", likesCount: 10 },
  { id: "p5", postText: "Some text 5", likesCount: 5 },
];

const PROFILE_ACTION_TYPES = {
  SET_PROFILE: "social-net/profile/SET-USER-PROFILE",
  ADD_NEW_POST: "social-net/profile/ADD-NEW-POST",
  DELETE_POST: "social-net/profile/DELETE-POST",
  SET_USER_STATUS: "social-net/profile/SET-USER-STATUS",
  SET_USER_PHOTOS: "social-net/profile/SET-USER-PHOTOS",
} as const;

export type PostType = {
  id: string;
  postText: string;
  likesCount: number;
};

export type ProfilePage = {
  profile: ProfileType | null;
  postsData: Array<PostType>;
  status: string;
};

export type ProfileAction =
  | ReturnType<typeof setUserProfile>
  | ReturnType<typeof setUserStatus>
  | ReturnType<typeof setUserPhotos>
  | ReturnType<typeof addNewPostAC>
  | ReturnType<typeof deletePostAC>;

const initState = {
  profile: null,
  postsData: DUMMY_POSTS,
  status: "",
};

export const profileReducer = (
  state: ProfilePage = initState,
  action: ProfileAction,
): ProfilePage => {
  switch (action.type) {
    case PROFILE_ACTION_TYPES.SET_PROFILE: {
      return { ...state, profile: action.profile };
    }
    case PROFILE_ACTION_TYPES.SET_USER_STATUS: {
      return { ...state, status: action.status };
    }
    case PROFILE_ACTION_TYPES.SET_USER_PHOTOS: {
      return {
        ...state,
        profile: { ...state.profile, photos: action.photos } as ProfileType,
      };
    }
    case PROFILE_ACTION_TYPES.ADD_NEW_POST: {
      const newPost: PostType = {
        id: action.newPostId,
        postText: action.postText,
        likesCount: 0,
      };

      return {
        ...state,
        postsData: [newPost, ...state.postsData],
      };
    }
    case PROFILE_ACTION_TYPES.DELETE_POST: {
      return {
        ...state,
        postsData: state.postsData.filter((p) => p.id !== action.postId),
      };
    }
    default: {
      return state;
    }
  }
};

// Action Creators
export const setUserProfile = (profile: ProfileType) => {
  return { type: PROFILE_ACTION_TYPES.SET_PROFILE, profile };
};

export const setUserStatus = (status: string) => {
  return { type: PROFILE_ACTION_TYPES.SET_USER_STATUS, status };
};

export const addNewPostAC = (postText: string) => {
  const newPostId = generateId();
  return { type: PROFILE_ACTION_TYPES.ADD_NEW_POST, newPostId, postText };
};

export const deletePostAC = (postId: string) => {
  return { type: PROFILE_ACTION_TYPES.DELETE_POST, postId };
};

export const setUserPhotos = (photos: UserPhotos) => {
  return { type: PROFILE_ACTION_TYPES.SET_USER_PHOTOS, photos };
};

// Thunk Creators
export const getUserProfile =
  (userId: number): RootThunk =>
  async (dispatch) => {
    const data = await profileAPI.getUserProfile(userId);
    dispatch(setUserProfile(data));
  };

export const getUserStatus = (userId: number): RootThunk => {
  return async (dispatch) => {
    const data = await profileAPI.getUserStatus(userId);
    dispatch(setUserStatus(data));
  };
};

export const updateUserStatus = (newStatus: string): RootThunk => {
  return async (dispatch) => {
    try {
      let data = await profileAPI.updateUserStatus(newStatus);
      if (data.resultCode === ResultCode.Success) {
        dispatch(setUserStatus(newStatus));
      } else {
        const errorMessage =
          data.messages.length > 1
            ? data.messages.join(". ")
            : data.messages[0];
        dispatch(setAppError(errorMessage));
      }
    } catch (error) {
      const errorMessage = (error as { message: string }).message;
      dispatch(setAppError(errorMessage));
    }
  };
};

export const saveAvatar = (file: File): RootThunk => {
  return async (dispatch) => {
    const data = await profileAPI.saveUserAvatar(file);

    if (data.resultCode === ResultCode.Success) {
      dispatch(setUserPhotos(data.data.photos));
    }
  };
};

export const saveProfile = (profile: ProfileType): RootThunk => {
  return async (dispatch, getState) => {
    const userId = getState().auth.userId;

    const data = await profileAPI.saveUserProfile(profile);

    if (data.resultCode === ResultCode.Success) {
      dispatch(getUserProfile(userId as number));
    } else {
      const message =
        data.messages.length > 0 ? data.messages[0] : "Some error";
      dispatch(stopSubmit("editProfileForm", { _error: message }));
      return Promise.reject(data.messages[0]);
    }
  };
};

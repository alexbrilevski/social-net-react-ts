import { getAuthUserData } from "./authReducer";
import type { RootThunk } from "./store";

const APP_ACTIONS = {
  SET_ISINITIALIZED: "social-net/app/SET_ISINITIALIZED",
  SET_APP_ERROR: "social-net/app/SET-APP-ERROR",
} as const;

export type AppInitState = typeof initState;

export type AppAction =
  | ReturnType<typeof setIsInitialized>
  | ReturnType<typeof setAppError>;

const initState = {
  isInitialized: false,
  error: null as string | null,
};

export const appReducer = (
  state: AppInitState = initState,
  action: AppAction,
): AppInitState => {
  switch (action.type) {
    case APP_ACTIONS.SET_ISINITIALIZED: {
      return { ...state, isInitialized: true };
    }
    case APP_ACTIONS.SET_APP_ERROR: {
      return { ...state, error: action.error };
    }
    default: {
      return state;
    }
  }
};

// Action Creators
export const setIsInitialized = () => {
  return { type: APP_ACTIONS.SET_ISINITIALIZED };
};
export const setAppError = (error: string | null) => {
  return { type: APP_ACTIONS.SET_APP_ERROR, error };
};

// Thunk Creators
export const initializeApp = (): RootThunk => (dispatch) => {
  Promise.all([
    dispatch(getAuthUserData()),
  ]).then(() => {
    dispatch(setIsInitialized());
  });
};

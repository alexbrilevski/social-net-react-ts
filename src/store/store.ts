import { applyMiddleware, combineReducers, compose, createStore } from "redux";
import { thunk, type ThunkAction } from "redux-thunk";
import { reducer as formReducer, type FormAction } from "redux-form";
import { authReducer, type AuthAction } from "./authReducer";
import { profileReducer, type ProfileAction } from "./profileReducer";
import { messagesReducer, type MessagesAction } from "./messagesReducer";
import { usersReducer, type UserActions } from "./usersReducer";
import { appReducer, type AppAction } from "./appReducer";

export type RootStore = typeof store;
export type RootState = ReturnType<typeof rootReducer>;

export type RootAction =
  | AppAction
  | AuthAction
  | ProfileAction
  | MessagesAction
  | UserActions;
export type RootThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  RootAction | FormAction
>;

const rootReducer = combineReducers({
  app: appReducer,
  form: formReducer,
  auth: authReducer,
  profilePage: profileReducer,
  messagesPage: messagesReducer,
  usersPage: usersReducer,
});

declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose;
  }
}

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  rootReducer,
  undefined,
  composeEnhancers(applyMiddleware(thunk)),
);

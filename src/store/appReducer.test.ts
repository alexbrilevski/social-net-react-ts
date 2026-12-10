import {
  appReducer,
  setAppError,
  setIsInitialized,
  type AppInitState,
} from "./appReducer";

let initState: AppInitState;

beforeEach(() => {
  initState = {
    isInitialized: false,
    error: null,
  };
});

test("App status should be set to state", () => {
  const newState = appReducer(initState, setIsInitialized());

  expect(initState.isInitialized).toBeFalsy();
  expect(newState.isInitialized).toBeTruthy();
});

test("App error should be set to state", () => {
  const error = "Some error occurred";

  const newState = appReducer(initState, setAppError(error));

  expect(initState.error).toBeNull();
  expect(newState.error).toBe(error);
});

import { useEffect, type FC } from "react";
import { useDispatch } from "react-redux";
import { setAppError } from "../../../store/appReducer";
import s from "./SnackBar.module.css";

type SnackBarProps = {
  error: string
};

export const SnackBar: FC<SnackBarProps> = ({ error }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      dispatch(setAppError(null));
    }, 3000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [dispatch]);

  return (
    <div className={s["snack-bar"]}>{error}</div>
  );
};

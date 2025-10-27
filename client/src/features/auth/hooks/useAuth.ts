import { useSelector, useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../../../app/store";
import { signIn, signUp } from "../model";

export const useAuth = () => {
  const state = useSelector((state: RootState) => state.auth);
  const dispatch: AppDispatch = useDispatch();

  return {
    ...state,
    signUp: (data: any) => dispatch(signUp(data)).unwrap(),
    signIn: (data: any) => dispatch(signIn(data)).unwrap(),
    // logout: () => dispatch(logout()),
  };
};

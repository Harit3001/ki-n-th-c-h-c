import { useReducer } from "react";

const initState = false;

const LOGIN = "login";
const LOGOUT = "logout";

function reducerLogin(state, action) {
  switch (action) {
    case LOGIN:
      return true;
    case LOGOUT:
      return false;
    default:
      throw new Error("Action không hợp lệ");
  }
}

export default function LoginUseReducer() {
  const [isLoggedIn, dispatch] = useReducer(reducerLogin, initState);
  return (
    <div>
      <h2>{isLoggedIn ? "Chào mừng xxx" : "Bạn chưa đăng nhập"}</h2>
      <button onClick={() => dispatch(LOGIN)}>Đăng nhập</button>
      <button onClick={() => dispatch(LOGOUT)}>Đăng xuất</button>
    </div>
  );
}

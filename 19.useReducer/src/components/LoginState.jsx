import { useState } from "react";

export default function LoginState() {
  const [isLoggedIn, setIsLogggedIn] = useState(false);
  return (
    <div>
      <h2>{isLoggedIn ? "Chào mừng xxx" : "Bạn chưa đăng nhập"}</h2>
      <button onClick={() => setIsLogggedIn(true)}>Đăng nhập</button>
      <button onClick={() => setIsLogggedIn(false)}>Đăng xuất</button>
    </div>
  );
}

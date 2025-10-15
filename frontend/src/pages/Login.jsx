import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import { useBrokerStore } from "../store/useBrokerStore";
import ButtonAuth from "../components/common/AuthButton";
import { useState } from "react";
import { ArrowRightFromLine, Eye, EyeOff } from "lucide-react";
import AuthInput from "../components/common/AuthInput";

const Login = () => {
  const { login, isLogging } = useBrokerStore();
  const naviagte = useNavigate();
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [loginError, setLoginError] = useState(null);
  const [passwordPreview, setPasswordPreview] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError(null);
    try {
      await login(loginData);
      setLoginData({ email: "", password: "" });
      naviagte("/dashboard");
    } catch (error) {
      setLoginError(error.response.data?.message);
    }
  };

  return (
    <AuthLayout
      formHeading={"OnBoardly"}
      formSubHeading={"Login to access your dashboard."}
      to={"/register"}
      footerLink={"Register"}
      footerText={"Don't have an account?"}
      handleSubmit={handleLogin}
    >
      <AuthInput
        label={"Email"}
        placeholder={"your@mail.com"}
        authData={loginData}
        setAuthData={setLoginData}
        setAuthError={setLoginError}
      />
      <AuthInput
        label={"Password"}
        placeholder={"******"}
        authData={loginData}
        setAuthData={setLoginData}
        setAuthError={setLoginError}
        passwordPreview={passwordPreview}
      >
        <div
          className="absolute right-5 top-10 cursor-pointer"
          onClick={() => setPasswordPreview((prev) => !prev)}
        >
          {" "}
          {!passwordPreview ? <EyeOff size={20} /> : <Eye size={20} />}
        </div>
      </AuthInput>

      {loginError && (
        <p className="text-red-500 text-xs text-center">{loginError}</p>
      )}

      <ButtonAuth disabled={isLogging || loginError}>
        <ArrowRightFromLine size={18} /> {isLogging ? "Logging in..." : "Login"}
      </ButtonAuth>
    </AuthLayout>
  );
};

export default Login;

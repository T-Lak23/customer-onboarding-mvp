import { useState } from "react";
import AuthInput from "../components/common/AuthInput";
import AuthLayout from "../components/layout/AuthLayout";
import { useBrokerStore } from "../store/useBrokerStore";
import { useNavigate } from "react-router-dom";
import { ArrowRightFromLine, Eye, EyeOff } from "lucide-react";
import ButtonAuth from "../components/common/AuthButton";

const Register = () => {
  const { register, isRegistering } = useBrokerStore();
  const naviagte = useNavigate();
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [registerError, setRegisterError] = useState(null);
  const [passwordPreview, setPasswordPreview] = useState(false);
  const handleRegister = async (e) => {
    e.preventDefault();
    setRegisterError(null);
    try {
      await register(registerData);
      setRegisterData({ name: "", email: "", password: "" });
      naviagte("/verification");
    } catch (error) {
      setRegisterError(error.response.data?.message);
    }
  };

  return (
    <AuthLayout
      formHeading={"OnBoardly"}
      formSubHeading={"Register to explore our features"}
      to={"/login"}
      footerLink={"Login"}
      footerText={"Already have an account?"}
      handleSubmit={handleRegister}
    >
      <AuthInput
        label={"Text"}
        placeholder={"John Doe"}
        authData={registerData}
        setAuthData={setRegisterData}
        setAuthError={setRegisterError}
      />
      <AuthInput
        label={"Email"}
        placeholder={"your@mail.com"}
        authData={registerData}
        setAuthData={setRegisterData}
        setAuthError={setRegisterError}
      />
      <AuthInput
        label={"Password"}
        placeholder={"******"}
        authData={registerData}
        setAuthData={setRegisterData}
        setAuthError={setRegisterError}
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

      {registerError && (
        <p className="text-red-500 text-xs text-center">{registerError}</p>
      )}

      <ButtonAuth disabled={isRegistering || registerError}>
        <ArrowRightFromLine size={18} />{" "}
        {isRegistering ? "Registering..." : "Register"}
      </ButtonAuth>
    </AuthLayout>
  );
};

export default Register;

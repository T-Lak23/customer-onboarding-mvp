import { Navigate, useNavigate } from "react-router-dom";
import { useBrokerStore } from "../store/useBrokerStore";
import { mask } from "../utils/maskMail";

const Verification = () => {
  const { authUser } = useBrokerStore();

  if (!authUser) {
    return <Navigate to="/login" />;
  }

  if (authUser.isverified) {
    return <Navigate to="/dashboard" />;
  }
  return (
    <div className="bg-main min-h-screen w-full flex justify-center items-center">
      <div className="bg-border p-5 rounded-lg flex flex-col gap-2 items-center">
        <h1 className="text-center text-xl font-semibold">Onboardly</h1>
        <p className="text-center">Hello {authUser?.name}</p>
        <p>We have sent a verification email to {mask(authUser?.email)}</p>
        <p>Verification link will expire in 1 hour</p>
      </div>
    </div>
  );
};

export default Verification;

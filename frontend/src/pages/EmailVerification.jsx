import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useBrokerStore } from "../store/useBrokerStore";
import toast from "react-hot-toast";

const EmailVerification = () => {
  const { verifyId, isVerifying, authUser } = useBrokerStore();
  const { id } = useParams();
  const navigate = useNavigate();
  const handleVerification = async () => {
    try {
      const visited = await verifyId(id);
      if (!visited) navigate("/dashboard");
      navigate("/login");
      toast.success("You are verified. Login to access dashbaord");
    } catch (error) {
      toast.error(error.response.data?.message);
    }
  };

  if (authUser?.isverified) return <Navigate to={"/dashboard"} />;
  return (
    <div className="bg-main h-screen w-full flex justify-center items-center">
      <button
        className="bg-primary disabled:bg-secondary-foreground disabled:cursor-not-allowed rounded-lg
       cursor-pointer text-primary-foreground font-medium flex items-center gap-2 px-4 py-3 justify-center"
        onClick={handleVerification}
      >
        {isVerifying ? "Verifying..." : "Verify Account"}
      </button>
    </div>
  );
};

export default EmailVerification;

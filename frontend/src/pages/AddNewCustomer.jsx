import { useState } from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CustomerInput from "../components/common/CustomerInput";
import EmailIcon from "@mui/icons-material/Email";
import NumbersIcon from "@mui/icons-material/Numbers";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import { useCustomerStore } from "../store/useCustomerStore";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const AddNewCustomer = () => {
  const navigate = useNavigate();
  const { createCustomer, isCreatingCustomer } = useCustomerStore();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gstin: "",
    type: "",
  });
  const [newError, setNewError] = useState(null);
  const handleCreateCustomer = async (e) => {
    e.preventDefault();
    try {
      await createCustomer(formData);
      setFormData({
        name: "",
        email: "",
        gstin: "",
        type: "",
      });
      navigate("/dashboard");
    } catch (error) {
      setNewError(error.response.data.message);
      toast.error(error.response.data.message);
    }
  };
  return (
    <div className="h-screen w-full pt-15">
      <form
        onSubmit={handleCreateCustomer}
        className="flex flex-col justify-center items-center gap-3 flex-1"
      >
        <h1 className="md:text-2xl text:xl font-bold text-center">
          Add Customer
        </h1>
        <CustomerInput
          id={"name"}
          label={"Full Name"}
          formData={formData}
          setFormData={setFormData}
          placeholder={"John Doe"}
          icon={<AccountCircleIcon />}
          setNewError={setNewError}
          keyVal={"name"}
        />
        <CustomerInput
          id={"email"}
          label={"email"}
          formData={formData}
          setFormData={setFormData}
          placeholder={"johndoe@gmail.com"}
          icon={<EmailIcon />}
          setNewError={setNewError}
          keyVal={"email"}
        />
        <div className="flex md:flex-row flex-col items-center gap-5 md:w-4/5 w-5/6">
          <CustomerInput
            id={"gstin"}
            label={"GSTIN"}
            formData={formData}
            setFormData={setFormData}
            placeholder={"22ABCDE1234F1Z5"}
            icon={<NumbersIcon />}
            className="w-full md:w-1/2"
            setNewError={setNewError}
            keyVal={"gstin"}
          />
          <FormControl fullWidth className="w-full md:w-1/2">
            <InputLabel id="type-label">Type</InputLabel>
            <Select
              labelId="type-label"
              id="type"
              value={formData.type}
              label="Type"
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, type: e.target.value }));
                setNewError(null);
              }}
            >
              <MenuItem value="">
                <em>Select Type</em>
              </MenuItem>
              <MenuItem value="importer">Importer</MenuItem>
              <MenuItem value="exporter">Exporter</MenuItem>
            </Select>
          </FormControl>
        </div>
        {newError && <p className="text-[14px] text-red-400">{newError}</p>}
        <button
          disabled={isCreatingCustomer}
          type="submit"
          className="bg-primary px-5 py-3 rounded-xl text-white font-medium cursor-pointer"
        >
          {isCreatingCustomer ? "Creating..." : "Create"}
        </button>
      </form>
    </div>
  );
};

export default AddNewCustomer;

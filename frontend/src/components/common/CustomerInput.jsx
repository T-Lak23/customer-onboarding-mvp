import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";

const CustomerInput = ({
  id,
  label,
  formData,
  setFormData,
  className,
  placeholder,
  icon,
  setNewError,
  keyVal,
}) => {
  return (
    <TextField
      id={id}
      label={label}
      value={formData[keyVal]}
      onChange={(event) => {
        setFormData((prev) => ({ ...prev, [keyVal]: event.target.value }));
        setNewError(null);
      }}
      className={className ? className : `md:w-4/5 w-5/6`}
      placeholder={placeholder}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">{icon}</InputAdornment>
          ),
        },
      }}
    />
  );
};

export default CustomerInput;

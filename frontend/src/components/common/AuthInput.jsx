const AuthInput = ({
  label,
  placeholder,
  authData,
  setAuthData,
  setAuthError,
  passwordPreview,
  children,
}) => {
  return (
    <div className="flex flex-col gap-1 relative">
      <label
        className="text-[14px] font-semibold"
        htmlFor={label.toLowerCase()}
      >
        {label.toLowerCase() === "text" ? "Name" : label.toLowerCase()}
      </label>

      <input
        type={
          label.toLowerCase() === "password"
            ? passwordPreview
              ? "text"
              : "password"
            : "text"
        }
        id={label.toLowerCase()}
        placeholder={placeholder}
        className="bg-input focus:outline-none focus:ring-0 placeholder:text-muted-foreground text-main-foreground px-4 py-3 rounded-lg border border-border"
        value={authData[label.toLowerCase()]}
        onChange={(e) => {
          setAuthData((prev) => ({
            ...prev,
            [label.toLowerCase() === "text" ? "name" : label.toLowerCase()]:
              e.target.value,
          }));
          setAuthError(null);
        }}
        autoComplete="off"
      />
      {children && children}
    </div>
  );
};

export default AuthInput;

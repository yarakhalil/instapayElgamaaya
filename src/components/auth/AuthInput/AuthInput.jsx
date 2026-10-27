function AuthInput({
  label,
  icon: Icon,
  type = "text",
  placeholder,
  value,
  onChange,
  endIcon,
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}

        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full border border-slate-200 rounded-lg py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
            Icon ? "pl-10" : "pl-3"
          } ${endIcon ? "pr-10" : "pr-3"}`}
        />

        {endIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
            {endIcon}
          </div>
        )}
      </div>
    </div>
  );
}

export default AuthInput;
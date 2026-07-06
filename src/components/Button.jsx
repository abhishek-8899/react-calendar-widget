const Button = ({
  children,
  type = "button",
  onClick,
  variant = "primary",
  className = "",
  disabled = false,
  ...props
}) => {
  const styles = {
    primary:
      "bg-gray-800 text-white hover:bg-gray-900",

    danger:
      "bg-red-500 text-white hover:bg-red-600",

    outline:
      "border border-gray-300 bg-white hover:bg-gray-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-lg
        px-4
        py-2
        text-sm
        font-medium
        transition
        duration-200
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${styles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
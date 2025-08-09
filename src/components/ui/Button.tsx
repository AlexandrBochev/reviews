import { type ButtonHTMLAttributes } from "react";

const variants = {
  primary: "text-white bg-primary-500 rounded-md hover:bg-primary-600 hover:shadow-2",
  ghost: "text-primary-700 hover:text-primary-500",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "ghost" | "primary";
  title?: string;
  isDisabled?: boolean
};

export const Button = ({ variant = "primary", children, title, isDisabled, ...props }: ButtonProps) => {
  return (
    <button
      className={`
        capitalize py-2 px-4 transition-all
        ${isDisabled ? "opacity-20 cursor-not-allowed" : "cursor-pointer"}
        ${variants[variant]}
      `}
      {...props}
      disabled={isDisabled}
    >
      {children ? children : title}
    </button>
  );
};

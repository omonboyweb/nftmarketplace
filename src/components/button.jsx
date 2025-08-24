import React from "react";
import clsx from "clsx";

const Button = ({
  children,
  variant = "primary",
  size = "sm",
  className,
  ...props
}) => {
  const sizes = {
    sm: "py-3 px-3 text-[16px] md:text-[18px] lg:text-[20px] ",
  };
  const variants = {
    primary:
      "bg-secondary-50 font font-medium w-full text-secondary-100 rounded-2xl hover:bg-secondary-60 transition",
    secondary:
      "bg-primary-50 font font-medium w-full text-primary-100 rounded-2xl hover:bg-primary-60 transition",
    outline:
      "border border-primary-10 font font-medium w-full text-primary-10 rounded-2xl hover:bg-neutral-50 transition",
  };
  return (
    <button
      className={clsx(variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

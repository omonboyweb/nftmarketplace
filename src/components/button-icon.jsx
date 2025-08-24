import clsx from "clsx";
export const ButtonIcon = ({
  children,
  className,
  size,
  variant,
  ...props
}) => {
  const variants = {
    primary:
      "bg-secondary-50 font font-medium w-full text-secondary-100 rounded-2xl hover:bg-secondary-60 transition",
    secondary:
      "bg-primary-50 font font-medium w-full text-primary-100 rounded-2xl hover:bg-primary-60 transition",
    outline:
      "border border-primary-10 font font-medium w-full text-primary-10 rounded-2xl hover:bg-neutral-50 transition",
  };
  const sizes = {
    sm: "rounded-[8px] w-6 h-6 md:rounded-2xl md:p-[5px] md:w-[44px] md:h-[44px] lg:w-[56px] lg:h-[56px]",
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

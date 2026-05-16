import clsx from "clsx";
import styles from "./Button.module.scss";

const Button = ({
  children,
  variant = "solid",
  color = "primary",
  type = "button",
  className,
  fullWidth = false,
  ...rest
}) => {
  return (
    <button
      className={clsx(styles.btn, styles[variant], styles[color], className)}
      style={{ width: fullWidth && "100%" }}
      type={type}
      aria-disabled={rest.disabled}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;

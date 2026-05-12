import clsx from "clsx";
import styles from "./Button.module.scss";

const Button = ({
  children,
  variant = "solid",
  color = "primary",
  className,
  fullWidth = false,
  ...rest
}) => {
  return (
    <button
      className={clsx(styles.btn, styles[variant], styles[color], className)}
      style={{ width: fullWidth && "100%" }}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;

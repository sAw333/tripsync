import clsx from "clsx";
import styles from "./Button.module.scss";

const Button = ({
  children,
  variant = "solid",
  color = "primary",
  className,
  ...rest
}) => {
  return (
    <button
      className={clsx(styles.btn, styles[variant], styles[color], className)}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;

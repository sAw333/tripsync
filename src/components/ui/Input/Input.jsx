import clsx from "clsx";
import styles from "./Input.module.scss";

const Input = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  iconBefore,
  iconAfter,
  className,
  inputClassName,
}) => {
  return (
    <div className={clsx(styles.inputGroup, className)}>
      {label && <label className={styles.inputLabel}>{label}</label>}
      <div className={styles.inputFieldWrapper}>
        {iconBefore && <span className={styles.inputIcon}>{iconBefore}</span>}
        <input
          type={type}
          className={clsx(styles.inputField, inputClassName)}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
        {iconAfter && <span className={styles.inputIcon}>{iconAfter}</span>}
      </div>
    </div>
  );
};

export default Input;

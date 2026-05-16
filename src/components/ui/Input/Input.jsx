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
  ...inputProps
}) => {
  return (
    <div className={clsx(styles.inputGroup, className)}>
      {label && <label className={styles.inputLabel}>{label}</label>}
      <div className={styles.inputFieldWrapper}>
        {iconBefore && <span className={styles.inputIcon}>{iconBefore}</span>}
        <input
          type={type}
          aria-label={label || placeholder}
          className={clsx(styles.inputField, inputProps.className)}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          {...inputProps}
        />
        {iconAfter && <span className={styles.inputIcon}>{iconAfter}</span>}
      </div>
    </div>
  );
};

export default Input;

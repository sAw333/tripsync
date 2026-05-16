import { useForm } from "react-hook-form";
import Button from "../../components/ui/Button/Button";
import Input from "../../components/ui/Input/Input";
import styles from "./Login.module.scss";

const SignIn = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    alert(JSON.stringify(data));
  };

  return (
    <div className={styles.signInFormContainer}>
      <div className={styles.signInHeader}>
        <h2>Welcome Back!</h2>
        <p>Sign in to continue</p>
      </div>

      {/* Sign In form goes here */}
      <form className={styles.signInForm} onSubmit={handleSubmit(onSubmit)}>
        <Input
          placeholder="Email"
          type="email"
          {...register("email", { required: true })}
        />
        <Input
          placeholder="Password"
          type="password"
          {...register("password", { required: true })}
        />
        <Button
          style={{ alignSelf: "flex-end" }}
          variant="text"
          type="button"
          color="primary"
        >
          Forgot Password?
        </Button>
        <Button type="submit">Sign In</Button>
      </form>
      <div className={styles.divider}>
        <p className={styles.orSeparator}>or continue with</p>
        <div className={styles.loginButtons}>
          <Button variant="outline">
            <i class="ri-google-line"></i>
          </Button>
          <Button variant="outline">
            <i class="ri-apple-fill"></i>
          </Button>
        </div>
      </div>
      <p className={styles.signUpPrompt}>
        Don't have an account ?
        <Button variant="text" color="primary">
          Sign Up
        </Button>
      </p>
    </div>
  );
};

export default SignIn;

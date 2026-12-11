import type { FC } from "react";
import { connect } from "react-redux";
import { type InjectedFormProps, reduxForm } from "redux-form";
import { Redirect } from "react-router-dom";
import type { RootState } from "../../store/store";
import { login } from "../../store/authReducer";
import { required } from "../../utils/validators";
import { createField, Input, type GetStringKeys } from "../../components/common/FormControls/FormControls";
import styles from "./SignIn.module.css";

type SignInFormData = {
  email: string,
  password: string,
  rememberMe: boolean,
  captcha: string,
};

type SignInFormProps = {
  captchaUrl: string | null,
};

type LoginFormFieldNames = GetStringKeys<SignInFormData>;

type MapStateToProps = {
  isAuth: boolean,
  captchaUrl: string | null,
};

type MapDispatchToProps = {
  login: (email: string, password: string, rememberMe: boolean, captcha: string) => void
};

type SignInProps = MapStateToProps & MapDispatchToProps;

const SignInForm: FC<InjectedFormProps<SignInFormData, SignInFormProps> & SignInFormProps> = (props) => {
  return (
    <form onSubmit={props.handleSubmit} className={styles["signin-form"]}>
      {props.error && <div className={styles["form-error"]}>{props.error}</div>}
      {createField<LoginFormFieldNames>(Input, "email", "email", "Email", "email", [required])}
      {createField<LoginFormFieldNames>(Input, "password", "password", "Password", "password", [required])}
      {createField<LoginFormFieldNames>(Input, "rememberMe", "remember-me", "Remember me", "checkbox", [])}

      {props.captchaUrl && <img src={props.captchaUrl} alt={"captcha"} />}
      {props.captchaUrl && createField<LoginFormFieldNames>(Input, "captcha", "captcha", "Symbols on the image", undefined, [required])}

      <div className="form-actions">
        <button>Sign in</button>
      </div>
    </form>
  );
};

const SignInFormContainer = reduxForm<SignInFormData, SignInFormProps>({ form: "signInForm" })(SignInForm);

const SignIn: FC<SignInProps> = (props) => {
  const onSignInFormSubmit = (formData: SignInFormData) => {
    props.login(formData.email, formData.password, formData.rememberMe, formData.captcha);
  };

  if (props.isAuth) {
    return <Redirect to={"/profile"} />;
  }

  return (
    <div>
      <h1 className={styles["page-title"]}>Sign in to DevsNet</h1>
      <SignInFormContainer onSubmit={onSignInFormSubmit} captchaUrl={props.captchaUrl} />
    </div>
  );
};

const mapStateToProps = (state: RootState) => ({
  isAuth: state.auth.isAuth,
  captchaUrl: state.auth.captchaUrl,
});

export default connect(mapStateToProps, { login })(SignIn);

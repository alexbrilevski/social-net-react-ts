import type { FC } from "react";
import { reduxForm, type InjectedFormProps } from "redux-form";
import type { ProfileType } from "../../../models/profile";
import { createField, Input, Textarea } from "../../../components/common/FormControls/FormControls";
import { required } from "../../../utils/validators";

type ProfileDataFormProps = {
  profile: ProfileType,
};

const ProfileDataForm: FC<InjectedFormProps<ProfileType, ProfileDataFormProps> & ProfileDataFormProps> = (
  {profile, handleSubmit, error}
) => {
  return (
    <form onSubmit={handleSubmit}>
      <h3>Profile info:</h3>
      {error && <div>{error}</div>}
      {createField(Input, "fullName", "fullName", "Full Name", "text", [required])}
      {createField(Textarea, "aboutMe", "aboutMe", "About Me", undefined, [required])}
      {createField(Input, "lookingForAJob", "lookingForAJob", "Looking For A Job", "checkbox", [required])}
      {createField(Textarea, "lookingForAJobDescription", "lookingForAJobDescription", "My skills", undefined, [required])}
      <div>
        <div><b>Contacts</b></div>
        {Object.keys(profile.contacts).map(key =>
          <div key={key}>
            {createField(Input, "contacts." + key, "contacts." + key, key, "text", [])}
          </div>
        )}
      </div>
      <div>
        <button>Save</button>
      </div>
    </form>
  );
};

export default reduxForm<ProfileType, ProfileDataFormProps>({form: "editProfileForm"})(ProfileDataForm);

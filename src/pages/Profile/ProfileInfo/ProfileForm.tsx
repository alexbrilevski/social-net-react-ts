import type { FC } from "react";
import { reduxForm, type InjectedFormProps } from "redux-form";
import type { ProfileType } from "../../../models/profile";
import { 
  createField, 
  Input, 
  Textarea, 
  type GetStringKeys 
} from "../../../components/common/FormControls/FormControls";
import { required } from "../../../utils/validators";

type ProfileFormProps = {
  profile: ProfileType,
};

type ProfileFormFieldNames = GetStringKeys<ProfileType>;

const ProfileForm: FC<InjectedFormProps<ProfileType, ProfileFormProps> & ProfileFormProps> = (
  {profile, handleSubmit, error}
) => {
  return (
    <form onSubmit={handleSubmit}>
      <h3>Profile info:</h3>
      {error && <div>{error}</div>}
      {createField<ProfileFormFieldNames>(Input, "fullName", "fullName", "Full Name", "text", [required])}
      {createField<ProfileFormFieldNames>(Textarea, "aboutMe", "aboutMe", "About Me", undefined, [required])}
      {createField<ProfileFormFieldNames>(Input, "lookingForAJob", "lookingForAJob", "Looking For A Job", "checkbox", [required])}
      {createField<ProfileFormFieldNames>(Textarea, "lookingForAJobDescription", "lookingForAJobDescription", "My skills", undefined, [required])}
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

export default reduxForm<ProfileType, ProfileFormProps>({form: "editProfileForm"})(ProfileForm);

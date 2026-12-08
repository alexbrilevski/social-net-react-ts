import { Component, type ChangeEvent, type FC } from "react";
import type { ProfileContacts, ProfileType } from "../../../models/profile";
import defaultAvatar from "../../../assets/images/man_avatar.png";

import styles from "./ProfileInfo.module.css";
import { ProfileStatus } from "./ProfileStatus";
import ProfileDataForm from "./ProfileDataForm";

type ProfileInfoProps = {
  isOwner: boolean,
  profile: ProfileType,
  status: string,
  updateUserStatus: (status: string) => void,
  saveAvatar: (file: File) => void,
  saveProfile: (profile: ProfileType) => Promise<{}>,
};

type ProfileInfoState = {
  editMode: boolean;
};

type ContactProps = {
  contactTitle: string,
  contactValue: string,
};

const Contact: FC<ContactProps> = ({contactTitle, contactValue}) => {
  return (
    <p>{contactTitle}: {contactValue}</p>
  );
};

type ProfileDataProps = {
  profile: ProfileType
  isOwner: boolean
  toggleEditMode: () => void
};

const ProfileData: FC<ProfileDataProps> = ({profile, isOwner, toggleEditMode}) => {
  const contactsList = Object.keys(profile.contacts).map(key => {
    const contactValue = profile.contacts[key as keyof ProfileContacts];
    if (contactValue) {
      return <Contact key={key} contactTitle={key} contactValue={contactValue}/>;
    }
  });

  return (
    <div>
      <h1>{profile.fullName}</h1>
      {profile.aboutMe && <p><b>About me</b>: {profile.aboutMe}</p>}
      <div>
        <p><b>Looking for a job</b>: {profile.lookingForAJob ? "Yes" : "No"}</p>
        {profile.lookingForAJob && <p><b>My skills</b>: {profile.lookingForAJobDescription}</p>}
      </div>
      <div>
        <p><b>Contacts</b>:</p>
        {contactsList}
      </div>
      {isOwner &&
      <div>
        <button onClick={toggleEditMode}>Edit</button>
      </div>
      }
    </div>
  );
};

class ProfileInfo extends Component<ProfileInfoProps> {
  state: ProfileInfoState = {
    editMode: false,
  }

  toggleEditMode = () => {
    this.setState({ editMode: !this.state.editMode });
  }

  changeProfileAvatar = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.files && e.currentTarget.files.length) {
      this.props.saveAvatar(e.currentTarget.files[0]);
    }
  }

  saveProfileData = (formData: ProfileType) => {
    this.props.saveProfile(formData).then(() => {
      this.toggleEditMode();
    });
  }

  render() {
    const {isOwner, profile, status, updateUserStatus} = this.props;
    const avatarSrc = profile.photos.large ?? defaultAvatar;

    return (
    <div className={styles["user-profile-info"]}>
      <div className={styles["user-photo"]}>
        <img src={avatarSrc} alt={profile.fullName} width="150" height="150" />
        {isOwner && <input type={"file"} onChange={this.changeProfileAvatar} />}
      </div>
      <div>
        <ProfileStatus
          status={status}
          updateUserStatus={updateUserStatus}
        />
        {this.state.editMode ? (
          <ProfileDataForm 
            profile={profile} 
            initialValues={profile} 
            onSubmit={this.saveProfileData}
          />
        ) : (
          <ProfileData 
            isOwner={isOwner} 
            profile={profile} 
            toggleEditMode={this.toggleEditMode}
          />
        )}
      </div>
    </div>
  );
  }
};

export default ProfileInfo;

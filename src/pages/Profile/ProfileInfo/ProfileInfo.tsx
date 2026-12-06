import type { ChangeEvent, FC } from "react";
import type { ProfileType } from "../../../models/profile";
import defaultAvatar from "../../../assets/images/man_avatar.png";

import styles from "./ProfileInfo.module.css";
import { ProfileStatus } from "./ProfileStatus";

type ProfileInfoProps = {
  isOwner: boolean,
  profile: ProfileType,
  status: string,
  updateUserStatus: (status: string) => void,
  saveAvatar: (file: File) => void,
};

const ProfileInfo: FC<ProfileInfoProps> = ({
  isOwner,
  profile,
  status,
  updateUserStatus,
  saveAvatar,
}) => {
  const avatarSrc = profile.photos.large ?? defaultAvatar;

  const changeProfileAvatar = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.files && e.currentTarget.files.length) {
      saveAvatar(e.currentTarget.files[0]);
    }
  };

  return (
    <div className={styles["user-profile-info"]}>
      <div className={styles["user-photo"]}>
        <img src={avatarSrc} alt={profile.fullName} width="150" height="150" />
        {isOwner && <input type={"file"} onChange={changeProfileAvatar} />}
      </div>
      <div>
        <h1>{profile.fullName}</h1>
        <ProfileStatus
          status={status}
          updateUserStatus={updateUserStatus}
        />
        {profile.lookingForAJob ?
          <>
            <p>Looking for a job: Yes</p>
            <p>{profile.lookingForAJobDescription}</p>
          </>
          :
          <p>Looking for a job: No</p>
        }
      </div>
    </div>
  );
};

export default ProfileInfo;

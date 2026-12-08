import type { FC } from "react";
import type { ProfileType } from "../../models/profile";
import ProfileInfo from "./ProfileInfo/ProfileInfo";
import PostListContainer from "./PostsList/PostListContainer";
import Preloader from "../../components/UI/Preloader/Preloader";

type ProfileProps = {
  isOwner: boolean,
  profile: ProfileType | null,
  status: string,
  updateUserStatus: (status: string) => void,
  saveAvatar: (file: File) => void,
  saveProfile: (profile: ProfileType) => Promise<{}>,
};

const Profile: FC<ProfileProps> = ({
  isOwner,
  profile,
  status,
  updateUserStatus,
  saveAvatar,
  saveProfile,
}) => {
  if (!profile) {
    return <Preloader />;
  }

  return (
    <div>
      <ProfileInfo
        isOwner={isOwner}
        profile={profile}
        status={status}
        updateUserStatus={updateUserStatus}
        saveAvatar={saveAvatar}
        saveProfile={saveProfile}
      />
      <PostListContainer />
    </div>
  );
};

export default Profile;

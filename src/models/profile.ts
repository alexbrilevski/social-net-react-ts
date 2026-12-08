import type { UserPhotos } from "./user";

export type ProfileContacts = {
  github?: string,
  vk?: string,
  facebook?: string,
  instagram?: string,
  twitter?: string,
  website?: string,
  youtube?: string,
  mainLink?: string,
}

export type ProfileType = {
  userId: number,
  fullName: string,
  aboutMe?: string,
  lookingForAJob: boolean,
  lookingForAJobDescription: string,
  contacts: ProfileContacts,
  photos: UserPhotos,
};

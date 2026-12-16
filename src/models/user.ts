export type UserPhotos = {
  small: string | null;
  large: string | null;
};

export type User = {
  id: string;
  name: string;
  status: string;
  photos: UserPhotos;
  followed: boolean;
};

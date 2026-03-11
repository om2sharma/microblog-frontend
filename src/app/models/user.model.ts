export interface UserResponse {
  id: number;
  fullName: string;
  username: string;
  email: string;
  bio: string;
  profileImage: string;
  createdAt: string; // ISO string from Instant
}
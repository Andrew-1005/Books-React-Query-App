import type { UserTypeWithoutId } from "../../entities/users/types/UserType";

export const userStorage = {
  setAccessToken: (token: string): void =>
    localStorage.setItem("accessToken", token),
  setRefreshToken: (token: string): void =>
    localStorage.setItem("refreshToken", token),
  getRefreshToken: (): string | null => localStorage.getItem("refreshToken"),
  getAccessToken: (): string | null => localStorage.getItem("accessToken"),
  setUserStorage: (user: UserTypeWithoutId): void =>
    localStorage.setItem("user", JSON.stringify(user)),
  getUserStorage: (): UserTypeWithoutId | null => {
    const user = localStorage.getItem("user");
    if (!user) return null;
    try {
      return JSON.parse(user) as UserTypeWithoutId;
    } catch {
      return null;
    }
  },

  clearUserStorage: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
  },
};

import { useState, type PropsWithChildren } from "react";
import { userStorage } from "../../shered/storage/userStorage";
import type {
  UserResType,
  UserTypeWithoutId,
} from "../../entities/users/types/UserType";
import { UserContext } from "../context/UserContext";
import { UserApi } from "../../entities/users/api/UserApi";
import { AxiosError } from "axios";

function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<UserTypeWithoutId | null>(() =>
    userStorage.getUserStorage(),
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<string | null>(null);

  const register = async ({ username, email, password }: UserTypeWithoutId) => {
    setIsError(null);
    setIsLoading(true);
    try {
      const data = await UserApi.register({ username, email, password });
      setUserStorage(data);
    } catch (error) {
      let message = "invalid";
      if (error instanceof AxiosError) {
        message = error.response?.data?.error || error.message;
      }
      setIsError(message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    const res = await UserApi.logout();
    if (res) {
      setUser(null);
      userStorage.clearUserStorage();
    }
  };

  function setUserStorage(data: UserResType) {
    setUser(data.user);
    userStorage.setAccessToken(data.accessToken);
    userStorage.setRefreshToken(data.refreshToken);
    userStorage.setUserStorage(data.user);
  }

  const value = {
    register,
    user,
    isLoading,
    setUser,
    isError,
    logout,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export default AuthProvider;

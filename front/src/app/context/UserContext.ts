import { createContext } from "react";
import type { UserTypeWithoutId } from "../../entities/users/types/UserType";

export type DefaultType = {
  user: UserTypeWithoutId | null;
  setUser: React.Dispatch<React.SetStateAction<UserTypeWithoutId | null>>;
  register: (data: UserTypeWithoutId) => Promise<void>;
  isLoading: boolean;
  isError: string | null;
  logout: () => Promise<void>;
};

const defaultValues: DefaultType = {
  user: null,
  setUser: () => {},
  register: async () => {},
  isLoading: false,
  isError: null,
  logout: async () => {},
};

export const UserContext = createContext(defaultValues);

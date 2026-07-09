import { BaseApi } from "../../../shered/baseApi/baseApi";
import type { UserTypeWithoutId } from "../types/UserType";

export class UserApi {
  static async register({ username, email, password }: UserTypeWithoutId) {
    const { data } = await BaseApi.post("/auth/register", {
      username,
      email,
      password,
    });

    return data;
  }

  static async login({ email, password }: UserTypeWithoutId) {
    const { data } = await BaseApi.post("/auth/login", { email, password });

    return data;
  }

  static async logout() {
    const { data } = await BaseApi.post("/auth/logout");

    return data.status === 200;
  }
}

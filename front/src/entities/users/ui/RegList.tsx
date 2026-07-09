import { useContext } from "react";
import { useForm } from "react-hook-form";
import { UserContext } from "../../../app/context/UserContext";
import type { UserTypeWithoutId } from "../types/UserType";
import Loader from "../../../shered/loader/Loader";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  SchemaReg,
  type SchemaRegType,
} from "../../../features/users/lib/validateReg";

function RegList() {
  const { register: registerFn, isLoading, isError } = useContext(UserContext);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<SchemaRegType>({ resolver: yupResolver(SchemaReg) });

  const onSubmitHandler = async (data: UserTypeWithoutId) => {
    try {
      await registerFn(data);
    } catch (isError) {
      console.log(isError);
    }
  };

  if (isLoading) {
    <Loader />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)}>
      {isError && <p>{isError}</p>}
      <label htmlFor="username">username </label>
      <input {...register("username")} />
      {errors && <p>{errors.username?.message}</p>}

      <label htmlFor="email">email </label>
      <input {...register("email")} />
      {errors && <p>{errors.email?.message}</p>}

      <label htmlFor="password">password </label>
      <input {...register("password")} />
      {errors && <p>{errors.password?.message}</p>}

      <button type="submit">Registration!</button>
    </form>
  );
}

export default RegList;

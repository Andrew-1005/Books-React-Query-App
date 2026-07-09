import * as yup from "yup";

export const SchemaReg = yup.object({
  username: yup.string().required("поле не должно быть пустым"),
  email: yup
    .string()
    .email("некоректный эмеил")
    .required("поле не должно быть пустым"),
  password: yup
    .string()
    .min(6, "пороль не может содержать менее 6 символов")
    .max(20, "")
    .required("поле не должно быть пустым"),
});

export type SchemaRegType = yup.InferType<typeof SchemaReg>;

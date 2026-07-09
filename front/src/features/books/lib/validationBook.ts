import * as yup from "yup";

export const SchemaBooksCreate = yup.object({
  title: yup.string().required("Поле не может быть пустым"),
  author: yup.string().required("Поле не может быть пустым"),
  price: yup
    .number()
    .typeError("Поле должно быть числом")
    .min(0)
    .required("Поле не может быть пустым"),
  isbn: yup.string().required("Поле не может быть пустым"),
  stock: yup
    .number()
    .typeError("Поле должно быть числом")
    .min(0)
    .required("Поле не может быть пустым"),
  image: yup
    .string()
    .url("некоректный url")
    .required("Поле не может быть пустым"),
  categoryId: yup
    .number()
    .typeError("Поле должно быть числом")
    .min(1)
    .required("вы забыли выбрать категорию"),
});

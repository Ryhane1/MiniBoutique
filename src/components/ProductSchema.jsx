import * as yup from "yup";

export const productSchema = yup.object({

    name: yup
        .string()
        .required("Le nom est obligatoire"),

    price: yup
        .number()
        .positive("Le prix doit être supérieur à 0")
        .required(),

    category: yup
        .string()
        .required("La catégorie est obligatoire"),

    image: yup
        .string()
        .url("URL invalide")
        .required("L'image est obligatoire")

});
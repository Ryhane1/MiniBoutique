import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { productSchema } from "../productSchema";

import { useNavigate } from "react-router-dom";

function AddProduct({ addProduct }) {

    const navigate = useNavigate();

    const {

        register,

        handleSubmit,

        formState: { errors }

    } = useForm({

        resolver: yupResolver(productSchema)

    });

    const onSubmit = (data) => {

        addProduct(data);

        navigate("/");

    };

    return (

        <form onSubmit={handleSubmit(onSubmit)}>

            <input
                placeholder="Nom"
                {...register("name")}
            />

            <p>{errors.name?.message}</p>

            <input
                type="number"
                placeholder="Prix"
                {...register("price")}
            />

            <p>{errors.price?.message}</p>

            <input
                placeholder="Catégorie"
                {...register("category")}
            />

            <p>{errors.category?.message}</p>

            <input
                placeholder="Image URL"
                {...register("image")}
            />

            <p>{errors.image?.message}</p>

            <button>

                Ajouter

            </button>

        </form>

    );

}

export default AddProduct;
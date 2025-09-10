import React from 'react'
import { useForm } from 'react-hook-form'
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { useNavigate } from 'react-router-dom'
const schema = yup
    .object({
        username: yup.string().min(5, "must be more than 5 char").required(),
        password: yup.string().min(8, "must be more than 8 char").max(11, "and must be less than 11").required(),
    })
    .required()
function FormHook() {
    const nav = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm(
        { resolver: yupResolver(schema) }
    )

    function save(values) {
        console.log(values);
        // navigate to anther compnent 
        // programing navgtion
        localStorage.setItem("token", "abc");
        alert("done")
        // nav('/movie', { state: { ...values } });

    }

    return (
        <form onSubmit={handleSubmit(save)}>
            <input {...register('username')} type='text' placeholder='enter your name' />
            <br />
            {errors.username?.message && <small style={{ color: "red" }}>{errors.username.message}</small>}
            <br />
            <input {...register('password')} type="password" placeholder='enter your password' />
            <br />
            {errors.password?.message && <small style={{ color: "red" }}>{errors.password.message}</small>}
            <button>save</button>
        </form>
    )
}

export default FormHook
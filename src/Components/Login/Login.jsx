import React, { useContext, useState } from 'react';
import style from './Login.module.css';
import { Button, Input, Spinner } from "@heroui/react";
import { useForm } from 'react-hook-form';
import z, { email, object } from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../Context/UserContext';



export default function Login() {

    let { userLogin, setUserLogin } = useContext(UserContext)
    let navigate = useNavigate();

    let [isLoading, setIsLoading] = useState(false)

    let [userError, setUserError] = useState("")



    // validation zod
    let schema = z.object({
        email: z.email("Invalid email format"),
        password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character."),

    })



    // authentication hook-form
    let form = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
        resolver: zodResolver(schema)
    })

    let { register, handleSubmit, formState } = form


    function handleRegister(values) {
        setIsLoading(true);
        setUserError("");

        axios
            .post("https://route-posts.routemisr.com/users/signin", values)
            .then((res) => {
                console.log(res.data);

                if (res.data.message === "signed in successfully") {
                    localStorage.setItem("userToken", res.data.data.token);

                    setUserLogin(res.data.data.token);

                    navigate("/");
                }
            })
            .catch((err) => {
                setUserError(err.response?.data?.message || "Something went wrong");
            })
            .finally(() => {
                setIsLoading(false);
            });
    }

    // ... مش هحتاجه علشان عملته تحت 
    // let { onBlur, onChange, name, ref } = register("email")


    return <>
        <div className='py-2'>
            <h1 className='text-3xl text-center font-semibold '>Login Form</h1>
            <h2 className='text-red-500 text-center text-4xl'>{userError}</h2>
            <div className="container w-[80%] mx-auto py-4">
                <div className="row flex">
                    <div className="w-full lg:w-1/2  mx-auto">
                        <form onSubmit={handleSubmit(handleRegister)}>

                            <Input {...register("email")} label="Email" placeholder=" Email" variant="bordered" size="lg" className="w-full my-4" type='email' />

                            {formState.errors.email && formState.touchedFields.email ? <p className='text-center text-red-600'>{formState.errors.email.message}</p> : ""}

                            <Input {...register("password")} label="Password" placeholder=" Password" variant="bordered" size="lg" className="w-full my-4" type='password' />

                            {formState.errors.password && formState.touchedFields.password ? <p className='text-center text-red-600'>{formState.errors.password.message}</p> : ""}

                            <Button className="block ms-auto" type="submit" color="primary" isDisabled={isLoading}>
                                {isLoading ? <Spinner color='current' size="lg" /> : "Login"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </>
}
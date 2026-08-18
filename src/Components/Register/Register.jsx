import React, { useState } from 'react';
import style from './Register.module.css';
import { Button, Input, Spinner } from "@heroui/react";
import { useForm } from 'react-hook-form';
import z, { email, object } from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';



export default function Register() {
    let navigate = useNavigate();

    let [isLoading, setIsLoading] = useState(false)

    let [userError, setUserError] = useState("")



    // validation zod
    let schema = z.object({
        name: z.string().min(1, "Name is required").max(15, "name can't excute 15 chara "),
        email: z.email("Invalid email format"),
        password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character."),
        rePassword: z.string(),
        dateOfBirth: z.string().refine((dataValue) => {
            let userDate = new Date(dataValue)
            let now = new Date();
            now.setHours(0, 0, 0,)
            return userDate < now
        }, "date can 't be in the future"),
        gender: z.enum(["male", "female"], "Gender should be male or female")
    }).refine(() => {
        return object.password === object.rePassword
    }, {
        error: "password & rePassword not match",
        path: ['rePassword']
    })
    



    // authentication hook-form
    let form = useForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            rePassword: "",
            dateOfBirth: "",
            gender: "",
        },
        resolver: zodResolver(schema)
    })

    let { register, handleSubmit, formState } = form


    function handleRegister(values) {
        setIsLoading(true)
        setUserError("");

        axios
            .post("https://route-posts.routemisr.com/users/signup", values)
            .then((res) => {
                // console.log(res.data);

                // لو عايز بعد النجاح
                navigate("/login")
                setIsLoading(false)

            })
            .catch((err) => {
                // console.log(err.response?.data);

                setUserError(err.response?.data.message);
                setIsLoading(false)
            });
    }


    // مش هحتاجه علشان عملته تحت 
    // let { onBlur, onChange, name, ref } = register("email")

    const gender = [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },]


    return <>
        <div className='py-2'>
            <h1 className='text-3xl text-center font-semibold '>Register Form</h1>
            {userError && <h2 className='text-red-500 text-center text-4xl'>{userError}</h2>}
            <div className="container w-[80%] mx-auto py-4">
                <div className="row flex">
                    <div className="w-full lg:w-1/2  mx-auto">
                        <form onSubmit={handleSubmit(handleRegister)}>
                            <Input {...register("name")} label="Name" placeholder=" Name" variant="bordered" ize="lg" className="w-full my-4" type='text' />
                            {formState.errors.name && formState.touchedFields.name ? <p className='text-center text-red-600'>{formState.errors.name.message}</p> : ""}

                            <Input {...register("email")} label="Email" placeholder=" Email" variant="bordered" size="lg" className="w-full my-4" type='email' />

                            {formState.errors.email && formState.touchedFields.email ? <p className='text-center text-red-600'>{formState.errors.email.message}</p> : ""}

                            <Input {...register("password")} label="Password" placeholder=" Password" variant="bordered" size="lg" className="w-full my-4" type='password' />

                            {formState.errors.password && formState.touchedFields.password ? <p className='text-center text-red-600'>{formState.errors.password.message}</p> : ""}

                            <Input {...register("rePassword")} label="RePassword" placeholder=" RePassword" variant="bordered" size="lg" className="w-full my-4" type='password' />

                            {formState.errors.rePassword && formState.touchedFields.rePassword ? <p className='text-center text-red-600'>{formState.errors.rePassword.message}</p> : ""}

                            <Input {...register("dateOfBirth")} label="Date Of birthday" placeholder=" RePassword" variant="bordered" size="lg" className="w-full my-4" type='date' />
                            {formState.errors.dateOfBirth && formState.touchedFields.dateOfBirth ? <p className='text-center text-red-600'>{formState.errors.dateOfBirth.message}</p> : ""}

                            <div className="w-full my-4">
                                {/* <label className="mb-2 block text-sm text-default-600">
                                        Gender
                                    </label> */}
                                <select {...register("gender")} defaultValue="" className="w-full rounded-xl border-2 border-default-200 bg-transparent px-3 py-3 outline-none transition-colors focus:border-blue-500">
                                    <option value="" disabled hidden> Select Gender </option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>
                            {formState.errors.gender && formState.touchedFields.gender ? <p className='text-center text-red-600'>{formState.errors.gender.message}</p> : ""}

                            <Button className="block ms-auto" type="submit" color="primary" isDisabled={isLoading}>
                                {isLoading ? <Spinner color='current' size="lg" /> : "Submit"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </>
}
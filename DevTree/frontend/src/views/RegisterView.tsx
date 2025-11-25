import { Link } from "react-router-dom";
import {useForm} from 'react-hook-form';
import { isAxiosError} from "axios";
import api from "../config/axios";
import {toast} from "sonner";
import type { RegisterForm } from "../types";

import ErrorMessage from "../components/ErrorMessage";


export default function RegisterView() {
    

    const initialValues: RegisterForm ={
        name: '',
        email: '',
        handle: '',
        password: '',
        password2: ''
    }

    const {register, watch, reset ,handleSubmit, formState: {errors}} = useForm({defaultValues: initialValues});
    
    const password = watch('password');
    const handleRegister = async(formData: RegisterForm) => {
        try {
            const {data} = await api.post(`/auth/register`, formData);
            toast.success(data);
            reset();
        } catch (error) {
            if(isAxiosError(error) && error.response){
                toast.error(error.response?.data.error);
            }
            
        }
    };
    

    return (
        <>
            <h1 className="text-center text-4xl text-white font-bold">Crear cuenta</h1>

            <form
                onSubmit={handleSubmit(handleRegister)}
                className="my-10 bg-white p-10 shadow rounded-lg max-w-md mx-auto"
            >
                <div className="my-5">
                    <label
                        htmlFor="name"
                        className="uppercase text-gray-600 block text-xl font-bold"

                    >
                        Nombre
                    </label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Tu Nombre"
                        className="w-full mt-3 p-3 border rounded-xl bg-gray-50"
                        {...register('name', 
                            {
                                required: 'El nombre es obligatorio'
                            }
                        )}
                    />
                    {errors.name && (
                        <ErrorMessage>
                            {errors.name.message}
                        </ErrorMessage>
                    )}
                </div>
                <div className="my-5">
                    <label
                        htmlFor="email"
                        className="uppercase text-gray-600 block text-xl font-bold"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Email de Registro"
                        className="w-full mt-3 p-3 border rounded-xl bg-gray-50"
                        {...register('email', 
                            {
                                required: 'El email es obligatorio',
                                pattern:{
                                    value: /\S+@\S+\.\S+/, 
                                    message: 'El email no es valido'
                                }
                            }
                        )}
                    />
                    {errors.email && (
                        <ErrorMessage>
                            {errors.email.message}
                        </ErrorMessage>
                    )}
                </div>
                {/* Handle */}
                <div className="my-5">
                    <label
                        htmlFor="handle"
                        className="uppercase text-gray-600 block text-xl font-bold"
                    >
                        Handle
                    </label>
                    <input
                        id="handle"
                        type="text"
                        placeholder="Handle de Registro"
                        className="w-full mt-3 p-3 border rounded-xl bg-gray-50"
                        {...register('handle', 
                            {
                                required: 'El handle es obligatorio'
                            }
                        )}
                    />
                    {errors.handle && (
                        <ErrorMessage>
                            {errors.handle.message}
                        </ErrorMessage>
                    )}
                </div>

                {/* Escribir contraseña */}
                <div className="my-5">
                    <label
                        htmlFor="password"
                        className="uppercase text-gray-600 block text-xl font-bold"
                    >
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Password de Registro"
                        className="w-full mt-3 p-3 border rounded-xl bg-gray-50"
                        {...register('password', 
                            {
                                required: 'El password es obligatorio',
                                minLength: {
                                    value:8, 
                                    message: 'El password debe ser de al menos 8 caracteres'
                                }
                            }
                        )}
                    />
                    {errors.password && (
                        <ErrorMessage>
                            {errors.password.message}
                        </ErrorMessage>
                    )}
                </div>
                {/* Repetir contraseña */}
                <div className="my-5">
                    <label
                        htmlFor="password2"
                        className="uppercase text-gray-600 block text-xl font-bold"
                    >
                        Repetir Password
                    </label>
                    <input
                        id="password2"
                        type="password"
                        placeholder="Repetir Password"
                        className="w-full mt-3 p-3 border rounded-xl bg-gray-50"
                        {...register('password2', 
                            {
                                required: 'Repetir password es obligatorio',
                                validate: (value) => value === password || 'Las contrasenas no son iguales'
                            }
                        )}
                    />
                    {errors.password2 && (
                        <ErrorMessage>
                            {errors.password2.message}
                        </ErrorMessage>
                    )}
                </div>

                <input
                    type="submit"
                    value="Crear Cuenta"
                    className="bg-cyan-400 mb-5 w-full py-3 text-white uppercase font-bold rounded hover:cursor-pointer hover:bg-sky-800 transition-colors"
                />

            </form>
            <nav className="mt-10">
                <Link className="text-center text-white text-lg block" to="/auth/login">¿Ya tienes una cuenta? Ingresa aqui</Link>
            </nav>
        </>
    )
}
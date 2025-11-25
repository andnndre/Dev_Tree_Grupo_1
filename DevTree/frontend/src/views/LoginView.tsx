import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import ErrorMessage from '../components/ErrorMessage';
import type { LoginForm } from "../types";
import api from "../config/axios";
import { toast } from "sonner";
import { isAxiosError } from "axios";

export default function LoginView() {
    const initialValues: LoginForm = {
        email: '',
        password: '',
    };

    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues });

    const handleLogin = async (formData: LoginForm) => {
        try {
            const {data} = await api.post(`/auth/login`, formData);
            toast.success(data);
            localStorage.setItem('AUTH_TOKEN', data);
        } catch (error) {
            if(isAxiosError(error) && error.response){
                toast.error(error.response?.data.error);
            }
            
        }
        
    };

    return (
        // Contenedor principal: Centra todo y da un fondo oscuro elegante
        <div className="flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
            
            {/* Tarjeta del formulario: Esta sí mantiene su color para destacar sobre el fondo */}
            <div className="max-w-md w-full space-y-8 bg-slate-900 p-10 rounded-2xl shadow-2xl border border-slate-700">
                
                <div className="text-center">
                    <h1 className="text-3xl font-extrabold text-white tracking-tight">
                        Iniciar Sesión
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                        Bienvenido de nuevo
                    </p>
                </div>

                <form onSubmit={handleSubmit(handleLogin)} className="mt-8 space-y-6">
                    <div className="space-y-5">
                        
                        {/* Campo Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="tu@ejemplo.com"
                                className="appearance-none block w-full px-4 py-3 bg-slate-800 border border-slate-600 placeholder-slate-500 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 sm:text-sm"
                                {...register("email", {
                                    required: "El email es obligatorio",
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: "Email no válido"
                                    }
                                })}
                            />
                            {errors.email && (
                                <div className="mt-1">
                                    <ErrorMessage>{errors.email.message}</ErrorMessage>
                                </div>
                            )}
                        </div>

                        {/* Campo Password */}
                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                                    Contraseña
                                </label>
                                <Link to="/auth/forgot-password" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                                    ¿Olvidaste tu contraseña?
                                </Link>
                            </div>
                            <input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className="appearance-none block w-full px-4 py-3 bg-slate-800 border border-slate-600 placeholder-slate-500 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 sm:text-sm"
                                {...register("password", {
                                    required: "La contraseña es obligatoria",
                                    minLength: {
                                        value: 8,
                                        message: "Mínimo 8 caracteres"
                                    }
                                })}
                            />
                            {errors.password && (
                                <div className="mt-1">
                                    <ErrorMessage>{errors.password.message}</ErrorMessage>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Botón */}
                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all shadow-lg"
                        >
                            Ingresar
                        </button>
                    </div>
                </form>

                <nav className="mt-6 text-center border-t border-slate-700 pt-6">
                    <span className="text-slate-400 text-sm">¿No tienes una cuenta? </span>
                    <Link 
                        className="text-indigo-400 hover:text-indigo-300 font-semibold text-sm transition-colors" 
                        to="/auth/register"
                    >
                        Regístrate aquí
                    </Link>
                </nav>
            </div>
        </div>
    );
}
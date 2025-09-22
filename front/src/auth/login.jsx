import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { loginApi } from "../api/authApi";
import { useState } from "react";

const Login = () => {
    const { register, handleSubmit } = useForm()
    const [errorEmail, setErrorEmail] = useState(null)
    const [errorPass, setErrorPass] = useState(null);
    const navigate = useNavigate();

    const onSubmit = (data) => {
        loginApi(data)
        .then((state) => {
            if(state.token){
                localStorage.setItem("token", state.token);
                navigate("/events")
            }

            if(state.message && state.type == "email"){
                setErrorEmail(state.message);
            }

            if(state.message && state.type == "password"){
                setErrorPass(state.message)
            }

        })
    }

    return (
        <>
            <main className="mainAuth">
                <form onSubmit={handleSubmit(onSubmit)} className="registerForm">
                    <div className="w-full flex items-center justify-start py-2">
                        <h3 className="text-xl font-bold">Connexion</h3>
                    </div>
                    <div className="w-full flex flex-col py-4 gap-4">
                        <div className="contentInput">
                            <label htmlFor="" className="text-sm">Email</label>
                            <input type="email" {...register("email")} placeholder="Entrez votre email" className="input" />
                            {errorEmail && (<small className="text-sm text-red-600">{errorEmail}</small>)}
                        </div>
                        <div className="contentInput">
                            <label htmlFor="" className="text-sm">Mot de passe</label>
                            <input type="password" {...register("password")}  placeholder="Entrez votre mot de passe" className="input" id="password" />
                            {errorPass && (<small className="text-sm text-red-600">{errorPass}</small>)}
                        </div>
                    </div>
                    <button className="btnRegister">Se connecter</button>
                    <p className="text-sm text-gray-500 text-center mt-4">Vous n'avez pas un compte? <Link to={"/register"} className="text-sm hover:text-green-600 hover:underline">cliquez ici</Link></p>
                </form>
            </main>
        </>
    )
}

export default Login
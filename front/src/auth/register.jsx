import { useForm } from "react-hook-form";
import { registerApi } from "../api/authApi";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const { register, handleSubmit } = useForm(); //hooks
    const navigate = useNavigate(); //hooks
    //register: name,
    //handleSubmit: 

    const onSubmit = (data) => {
        const formData = new FormData();
        formData.append("username", data.username)
        formData.append("email", data.email);
        formData.append("password", data.password);

        if(data.passwordConfirm != data.password){
            alert("mot de passe different");
            return
        }

        const dataForm = Object.fromEntries(formData.entries());

        const res = registerApi(dataForm)
        .then((state) => {
            localStorage.setItem("token", state.token);
        })

        if(res){
            navigate("/events")
        }
    }

    return (
        <>
            <main className="mainAuth">
                <form onSubmit={handleSubmit(onSubmit)} className="registerForm">
                    <div className="w-full flex items-center justify-start py-2">
                        <h3 className="text-xl font-bold">Inscription</h3>
                    </div>
                    <div className="w-full flex flex-col py-4 gap-4">
                        <div className="contentInput">
                            <label htmlFor="" className="text-sm">Username</label>
                            <input type="text" {...register("username")} placeholder="Entrez votre username" className="username input" />
                        </div>
                        <div className="contentInput">
                            <label htmlFor="" className="text-sm">Email</label>
                            <input type="email" {...register("email")}  placeholder="Entrez votre email" className="input" />
                        </div>
                        <div className="contentInput">
                            <label htmlFor="" className="text-sm">Mot de passe</label>
                            <input type="password" {...register("password")}  placeholder="Entrez votre mot de passe" className="input" id="password" />
                        </div>
                        <div className="contentInput">
                            <label htmlFor="" className="text-sm">Confirmation mot de passe</label>
                            <input type="password" {...register("passwordConfirm")} placeholder="Repetez votre mot de passe" className="input" />
                        </div>
                    </div>
                    <button className="btnRegister">S'inscrire</button>
                    <p className="text-sm text-gray-500 text-center mt-4">Vous avez déjà un compte? <a href="login.html" className="text-sm hover:text-green-600 hover:underline">cliquez ici</a></p>
                </form>
            </main>
        </>
    )
}

export default Register
import { use, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../features/auth";
import { useNavigate } from "react-router-dom";

type FormState = "sign-in" | "sign-up";

const AuthPage = () => {
    const [formState, setFormState] = useState<FormState>("sign-up");
    const { register, handleSubmit, reset } = useForm();

    const tabs: FormState[] = ["sign-up", "sign-in"];

    const { signUp, signIn, error } = useAuth();

    const navigate = useNavigate();

    const onSubmit = async (data: any) => {
        try {
            if (formState === "sign-up") {
                await signUp({ ...data, confirmPassword: undefined }); // will throw if error
                reset();
                alert("User created successfully");
            } else {
                await signIn({ email: data.email, password: data.password });
                alert("Signed in successfully");
            }
            navigate("/");
        } catch (err: any) {
            alert(error || "Something went wrong");
        }
    };

    return (
        <div className="flex flex-col items-center">
            <div className="flex gap-0.5 justify-center mb-4">
                {tabs.map((tab) => (
                    <span
                        key={tab}
                        onClick={() => setFormState(tab)}
                        className={`cursor-pointer border-2 px-3 py-1 ${formState === tab ? "border-amber-200" : ""
                            }`}
                    >
                        {tab === "sign-up" ? "Sign up" : "Sign in"}
                    </span>
                ))}
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-3 border-2 flex flex-col gap-2 w-80">
                {formState === "sign-up" && (
                    <>
                        <input
                            {...register("firstName")}
                            className="border p-1"
                            type="text"
                            placeholder="First Name"
                        />
                        <input
                            {...register("lastName")}
                            className="border p-1"
                            type="text"
                            placeholder="Last Name"
                        />
                        <input
                            {...register("email")}
                            className="border p-1"
                            type="text"
                            placeholder="Email"
                        />
                        <input
                            {...register("password")}
                            className="border p-1"
                            type="text"
                            placeholder="Password"
                        />
                        <input
                            {...register("confirmPassword")}
                            className="border p-1"
                            type="text"
                            placeholder="Confirm Password"
                        />
                    </>
                )}

                {formState === "sign-in" && (
                    <>
                        <input
                            {...register("email")}
                            className="border p-1"
                            type="text"
                            placeholder="Email"
                        />
                        <input
                            {...register("password")}
                            className="border p-1"
                            type="text"
                            placeholder="Password"
                        />
                    </>
                )}

                <button>Submit</button>
            </form>
        </div>
    );
};

export default AuthPage;

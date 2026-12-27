"use client"
import { toast, Toaster } from "@/components/ui/toast"
import { TypeOutline } from "lucide-react"
import { useForm } from "react-hook-form"
import { email, string, success } from "zod"

export default function LoginAuthForm() {
    type loginType = {
        email: string,
        password: string,
    }

    //Seup use form from react-hook-form
    const {
        register, // wait for catch value from inpit user data
        handleSubmit,// use for catch data to implement with logic when it work 
        formState: { errors }  //use for castch error 

    } = useForm<loginType>({
        defaultValues: {
            email: '',
            password: ''
        }
    })

    const onHandleLogin = async (data: loginType) => {
        // console.log(`====> Data From Form: ` , {data})    just use for see data donnot use in reall project 
        const response = await fetch(`/api/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
            }
        )
        const resultData = await response.json();
        if(response?.ok && resultData?.refreshToken){
            toast.add({
                type: 'succes',
                description: "You're Login Succesfully"
            })
        }else{
             toast.add({
                type: 'error',
                description: "You're Login Faild"
            })
        }
        return resultData;

}

return (
    
    <div className="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mb-6 space-y-1.5">
            <Toaster/>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Login Form
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Enter your email below to login to your account
            </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit(onHandleLogin)}>
            {/* Email */}
            <div className="space-y-2">
                <label
                    htmlFor="email"
                    className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 dark:text-zinc-50"
                >
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    placeholder="example@gmail.com"
                    required
                    className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                    {...register("email", { required: "Email is required" })}
                />
            </div>

            {/* Password */}
            <div className="space-y-2">
                <label
                    htmlFor="pwd"
                    className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 dark:text-zinc-50"
                >
                    Password
                </label>
                <input
                    id="pwd"
                    type="password"
                    placeholder="••••••••••••"
                    required
                    className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"

                    {...register("password", { required: "Password is required" })}
                />
                <p className="text-red-700"> {errors.email?.message}</p>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90 dark:focus-visible:ring-zinc-300"
            >
                Login
            </button>
        </form>
    </div>
)
}

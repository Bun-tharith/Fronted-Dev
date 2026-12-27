

"use client"

import { Controller, useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"
import { useRouter } from "next/navigation"

// const formSchema = z.object({
//   username: z
//     .string()
//     .min(5, "Bug title must be at least 5 characters.")
//     .max(32, "Bug title must be at most 32 characters."),
//   description: z
//     .string()
//     .min(20, "Description must be at least 20 characters.")
//     .max(100, "Description must be at most 100 characters."),
// })


export function RegisterAuthForm() {
    type registerType = {
        username: string,
        phoneNumber: string,
        address: {
            addressLine1: string,
            addressLine2: string,
            road: string,
            linkAddress: string,
        },
        email: string,
        password: string,
        confirmPassword: string,
        profile: string,
    }
    const form = useForm({
        // resolver: zodResolver(formSchema),
        defaultValues: {
            username: "",
            phoneNumber: "",
            address: {
                addressLine1: "string",
                addressLine2: "string",
                road: "string",
                linkAddress: "string"
            },
            email: "",
            password: "",
            confirmPassword: "",
            profile: "https://bi\"(uFA*1U:2(nYal;wL;'-P`y\\)p>=m]o2mk+>f;:B5STB"
        },
    })
    const router = useRouter()
    const onSubmit = async (data: registerType) => {
        const response = await fetch(`/api/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        const resultDataRegister = await response.json();
        if (response?.ok &&!resultDataRegister?.error) {
            toast.add({
                type: 'succes',
                description: "You're Login Succesfully"
            })
            router.push("/")
        } else {
            toast.add({
                type: 'error',
                description: "You're Login Faild"
            })
        }
        return resultDataRegister;
    }

    return (
        <Card className="w-full sm:max-w-md mx-auto my-8">
            <CardHeader>
                <CardTitle className="text-center text-2xl font-bold">Register Form</CardTitle>
            </CardHeader>
            <CardContent>
                <form id="form-rhf-demo" noValidate onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        {/* username */}
                        <Controller
                            name="username"
                            control={form.control}
                            rules={{ required: "Username is required" }}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="username">Username</FieldLabel>
                                    <Input {...field} id="username" aria-invalid={fieldState.invalid} placeholder="kudo" />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        {/* phoneNumber */}
                        <Controller
                            name="phoneNumber"
                            control={form.control}
                            rules={{ required: "Phone number is required" }}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="phoneNumber">Phone Number</FieldLabel>
                                    <Input {...field} id="phoneNumber" type="tel" aria-invalid={fieldState.invalid} placeholder="+855 12345678" />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        {/* email */}
                        <Controller
                            name="email"
                            control={form.control}
                            rules={{ required: "Email is required" }}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="email">Email</FieldLabel>
                                    <Input {...field} id="email" type="email" aria-invalid={fieldState.invalid} placeholder="example@gmail.com" />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        {/* password */}
                        <Controller
                            name="password"
                            control={form.control}
                            rules={{
                                required: "Password is required",
                                minLength: { value: 8, message: "At least 8 characters" },
                            }}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="password">Password</FieldLabel>
                                    <Input {...field} id="password" type="password" aria-invalid={fieldState.invalid} />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        {/* confirmPassword */}
                        <Controller
                            name="confirmPassword"
                            control={form.control}
                            rules={{
                                required: "Please confirm your password",
                                validate: (value) => value === form.getValues("password") || "Passwords do not match",
                            }}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
                                    <Input {...field} id="confirmPassword" type="password" aria-invalid={fieldState.invalid} />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                </form>
            </CardContent>
            <CardFooter>
                <Field orientation="horizontal">
                    <Button type="submit" form="form-rhf-demo">Register</Button>
                </Field>
            </CardFooter>
        </Card>
    )
}

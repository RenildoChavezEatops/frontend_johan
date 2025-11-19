'use client';


import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import {useRouter} from "next/navigation";
import {registerRequest} from "@/lib/api";


export default function RegisterForm() {
    const [form, setForm] = useState({ email: "", password: "", user: "" });
    const [error, setError] = useState("");
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await registerRequest(form);
            router.push("/login");
        } catch (err) {
            setError("Credenciales incorrectas");
        }
    };


    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            <Input label="Correo" name="email" type="email" value={form.email} onChange={handleChange} />
            <Input label="Contraseña" name="password" type="password" value={form.password} onChange={handleChange} />
            <Input label="Usuario" name="user" type="text" value={form.user} onChange={handleChange} />
            <Button type="submit">Registrarme</Button>
        </form>
    );
}
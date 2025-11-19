'use client';


import {useState} from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import {useRouter} from "next/navigation";
import {loginRequest} from "@/lib/api";


export default function LoginForm() {
    const [form, setForm] = useState({email: "", password: ""});
    const [error, setError] = useState("");
    const router = useRouter();


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({...form, [e.target.name]: e.target.value});
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await loginRequest(form.email, form.password);
            router.push("/chat");
        } catch (err) {
            setError("Credenciales incorrectas");
        }
    };


    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            <Input
                label="Correo"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
            />


            <Input
                label="Contraseña"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
            />


            <Button type="submit">Ingresar</Button>
        </form>
    );
}
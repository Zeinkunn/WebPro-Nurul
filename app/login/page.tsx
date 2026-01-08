'use client';

import { login, register } from "@/lib/actions";
import { useFormState } from "react-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { redirect } from "next/navigation";

// Client Component to handle form state
export default function LoginPage() {
    const [isRegister, setIsRegister] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(formData: FormData) {
        setError("");
        if (isRegister) {
            const res = await register(null, formData);
            if (res?.message) setError(res.message);
            else {
                setIsRegister(false);
                setError("Registration successful! Please login.");
            }
        } else {
            const res = await login(null, formData);
            if (res?.message) setError(res.message);
            else window.location.href = '/admin'; // Force refresh to update cookies
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-6 shadow-md">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                        {isRegister ? "Buat Akun Baru" : "Login ke Akun Anda"}
                    </h2>
                </div>

                <form action={handleSubmit} className="space-y-6">
                    {isRegister && (
                        <div>
                            <Label htmlFor="name">Nama Lengkap</Label>
                            <Input id="name" name="name" type="text" required className="mt-2" />
                        </div>
                    )}

                    <div>
                        <Label htmlFor="email">Email address</Label>
                        <Input id="email" name="email" type="email" required className="mt-2" />
                    </div>

                    <div>
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" type="password" required className="mt-2" />
                    </div>

                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <Button type="submit" className="w-full bg-pink-500 hover:bg-pink-600">
                        {isRegister ? "Register" : "Sign in"}
                    </Button>
                </form>

                <div className="text-center">
                    <button
                        type="button"
                        onClick={() => setIsRegister(!isRegister)}
                        className="text-sm text-pink-600 hover:text-pink-500"
                    >
                        {isRegister ? "Sudah punya akun? Login" : "Belum punya akun? Register"}
                    </button>
                </div>
            </div>
        </div>
    );
}

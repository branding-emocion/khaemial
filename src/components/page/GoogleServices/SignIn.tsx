"use client";
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
export default function SignIn() {
  return (
    <button
      onClick={() => signIn()}
      className="flex gap-2 items-center text-[#374151] hover:text-azul-light text-base font-semibold px-4 py-4  transition-colors duration-300"
    >
      <p>Iniciar Sesión</p> <FcGoogle className="w-5 h-5"></FcGoogle>
    </button>
  );
}

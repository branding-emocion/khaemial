"use client";
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
export default function SignIn(props: { inverted?: boolean }) {
  const { inverted } = props;
  return (
    <button
      onClick={() => signIn("google")}
      className={`flex gap-2 items-center ${
        inverted
          ? "text-blanquito hover:text-gray-200"
          : "text-azul-contrast hover:text-azul-light"
      } text-base font-semibold px-4 py-4 transition-colors duration-300`}
    >
      <p>Iniciar Sesión</p> <FcGoogle className="w-5 h-5" />
    </button>
  );
}

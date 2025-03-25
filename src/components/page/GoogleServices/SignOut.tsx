"use client";
import { signOut } from "next-auth/react";

export default function SignOut(props: { inverted?: boolean }) {
  const { inverted } = props;
  return (
    <button
      onClick={() => signOut()}
      className={`flex items-center ${
        inverted
          ? "text-blanquito hover:text-gray-200"
          : "text-azul-contrast hover:text-azul-light"
      } text-base font-semibold px-4 py-4 transition-colors duration-300`}
    >
      Cerrar Sesión
    </button>
  );
}

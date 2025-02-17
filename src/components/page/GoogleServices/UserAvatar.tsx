"use client";
import { useSession } from "next-auth/react";

export default function UserAvatar() {
  const { data: session } = useSession();

  if (!session?.user) return null;

  return (
    <div>
      <img
        className=" rounded-full w-6 h-6"
        src={session.user.image ?? "/imagen.jpg"}
        alt="User Avatar"
      />
    </div>
  );
}

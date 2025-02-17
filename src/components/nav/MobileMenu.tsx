"use client";
import { LinkMenu } from "@/types/linksMenu";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { FaExpandAlt } from "react-icons/fa";
import { useSession } from "next-auth/react";
import SignOut from "../page/GoogleServices/SignOut";
import SignIn from "../page/GoogleServices/SignIn";
import UserAvatar from "../page/GoogleServices/UserAvatar";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: LinkMenu[];
}

export default function MobileMenu({
  isOpen,
  links,
  onClose,
}: MobileMenuProps) {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession();

  useEffect(() => {
    const handleClickOutsite = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutsite);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutsite);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-500 ${
          isOpen ? "opacity-50" : "opacity-0"
        }`}
      ></div>
      <div
        ref={sidebarRef}
        className={`absolute top-0 right-0 w-[300px] sm:w-[400px] h-full bg-white shadow-lg transform transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="">
          <div className="p-4 flex justify-between items-center">
            <h2 className="text-xl font-semibold">Menu</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <FaExpandAlt className="h-5 w-5" />
            </button>
          </div>
          <nav className="space-y-4 flex flex-col ">
            {links.map((link, index) => (
              <MobileLink
                onClose={onClose}
                key={index}
                href={link.href}
                text={link.text}
              />
            ))}
            {session?.user?.name ? (
              <div className="flex gap-2 items-center px-4 py-4">
                {/* <p>hay usuario, {session.user.name}</p> */}
                <UserAvatar></UserAvatar>
                <SignOut></SignOut>
              </div>
            ) : (
              <SignIn></SignIn>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}

function MobileLink({
  href,
  text,
  onClose,
}: LinkMenu & { onClose: () => void }) {
  return (
    <Link
      href={href}
      className="text-[#374151] hover:text-azul-light text-base font-semibold px-4 py-4 border-b border-black/10  transition-colors duration-300"
      onClick={onClose}
    >
      {text}
    </Link>
  );
}

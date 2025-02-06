"use client";
import { LinkMenu } from "@/types/linksMenu";
import { motion } from "framer-motion";
import Link from "next/link";
import { transition } from "three/examples/jsm/tsl/display/TransitionNode.js";

const menuVariants = {
    hidden: { opacity: 0, x: "100%", transition: { duration: 0.3, type: "tween"} },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3, type: "tween"} },
    exit: { opacity: 0, x: "100%", transition: { duration: 0.3, type: "tween"} }
};

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  links: LinkMenu[];
}

export default function MobileMenu({
  isOpen,
  links,
  setIsOpen,
}: MobileMenuProps) {
  const onClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <motion.div
          className="fixed top-0 left-0 w-full h-full bg-black/70 backdrop-blur-sm z-40"
          initial="hidden"
          animate={isOpen ? "visible" : "hidden"}
          exit={{ opacity: 0 }}
          variants={{
            "visible": { opacity: 1, display: "block" },
            "hidden": { opacity: 0, display: "none" }
          }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        />
      <motion.div
        initial="hidden"
        animate={isOpen ? "visible" : "hidden"}
        exit="exit"
        variants={menuVariants}
        className={`fixed top-0 right-0 w-[80%] sm:w-[50%] h-screen bg-white flex flex-col py-4 shadow-md z-[10000] transition-all`}
      >
        <button onClick={onClose} className="self-end px-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
          >
            <path
              fill="#005994"
              d="M18.3 5.71L12 12l-6.3-6.29-1.42 1.42L10.59 13.4l-6.3 6.3 1.42 1.42L12 14.82l6.3 6.3 1.42-1.42-6.3-6.3 6.3-6.29-1.42-1.42z"
            />
          </svg>
        </button>
        {links.map((link, index) => (
          <Link
            href={link.href}
            key={index}
            className="text-[#374151] hover:text-azul-light font-semibold px-4 py-4 border-b border-black/10 text-lg transition-colors duration-300"
          >
            {link.text}
          </Link>
        ))}
      </motion.div>
    </>
  );
}

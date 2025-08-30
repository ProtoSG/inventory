import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface Props {
  icon: ReactNode;
  name: string;
  link: string;
}

export function ItemLink({icon, name, link}: Props) {
  const location = useLocation();
  const isSelected = location.pathname === link;

  return (
    <Link
      to={link}
      className={`
        flex gap-2 items-center hover:bg-teal-500
        ${isSelected ? "bg-teal-500 text-white" : "text-black"}
      `}
    >
      {icon}
      <p>{name}</p>
    </Link>
  )
}


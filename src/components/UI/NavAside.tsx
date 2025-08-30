import type { ReactNode } from "react"
import { DashboardIcon } from "../../icons";
import { ItemLink } from "./ItemLink";

interface linkItem {
  icon: ReactNode;
  name: string;
  link: string;
}

const LINKS: linkItem[] = [
  {
    icon: <DashboardIcon />,
    name: "Dashboard",
    link: "/"
  }
]

export function NavAside() {
  return (
    <aside className="p-4 h-dvh">
      {/* Logo */}
      <div className="bg-zinc-300 rounded-md size-14">
      </div>
      {/* ListNav */}
      <nav>
        <ul>
          {LINKS.map((item) => (
            <ItemLink
              key={item.link}
              icon={item.icon}
              name={item.name}
              link={item.link}
            />
          ))}
        </ul>
      </nav>
      {/* Logout */}
    </aside>
  )
}


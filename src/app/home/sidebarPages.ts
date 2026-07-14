import { LuKey, LuHistory, LuUsers } from "react-icons/lu";

export const sidebarLinks = [
  {
    label: "Empréstimos",
    link: "/home",
    icon: LuKey, // Passa a referência da função do componente
  },
  {
    label: "Histórico / Logs",
    link: "/home/keyLoans",
    icon: LuHistory,
  },
  {
    label: "Servidores",
    link: "/home/servidores",
    icon: LuUsers,
  },
];
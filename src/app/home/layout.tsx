import Link from 'next/link';
import { LuKey, LuHistory, LuUsers, LuLogOut, LuSettings } from "react-icons/lu";
import { sidebarLinks } from './sidebarPages'

export default function KeysLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-screen bg-slate-100 overflow-hidden">

      {/* SIDEBAR */}
      <aside className="w-64 h-full bg-slate-900 text-slate-300 flex flex-col justify-between border-r border-slate-800">

        {/* Topo da Sidebar: Logo / Título */}
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8">
            <span className="text-3xl">🔑</span>
            <div>
              <h2 className="font-bold text-white text-lg tracking-wide">Control Keys</h2>
              <p className="text-xs text-slate-500">Hosp. Três Colinas</p>
            </div>
          </div>

          {/* Links de Navegação */}
          <nav className="space-y-1.5">
            {sidebarLinks.map(link => {
              return (
                <Link
                  href={link.link}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition"
                >
                  <link.icon className="size-5" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Rodapé da Sidebar: Configurações e Sair */}
        <div className="p-4 border-t border-slate-800 space-y-1">
          <Link
            href="/keys/configuracoes"
            className="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition"
          >
            <LuSettings className="size-5" />
            <span>Configurações</span>
          </Link>

          <Link
            href="/login"
            className="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-950/30 hover:text-red-300 transition"
          >
            <LuLogOut className="size-5" />
            <span>Sair do Sistema</span>
          </Link>
        </div>

      </aside>

      {/* ÁREA DE CONTEÚDO PRINCIPAL (Aqui entram suas páginas) */}
      <main className="flex-1 h-full overflow-y-auto p-8">
        {children}
      </main>

    </div>
  );
}
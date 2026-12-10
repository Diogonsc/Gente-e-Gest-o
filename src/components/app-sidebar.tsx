import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  BookOpenIcon,
  LayoutGridPlus,
  Plus,
  FileUser,
  GraduationCap,
  Database,
} from "lucide-react";

import LogoFullLight from "@/assets/logo-full-dark.png";
import LogoFullDark from "@/assets/logo-full-white.png";
import LogoPq from "@/assets/logo-pq.png";

// This is sample data.

const data = {
  user: {
    name: "Diogo Nascimento",
    email: "dnascimento@makeconsultores.com.br",
    avatar: "/avatars/shadcn.jpg",
  },

  teams: [
    {
      name: "Gente e Gestão",
      logo: (
        <>
          {/* Logo completa - Light e Dark */}
          <div className="flex w-full min-w-0 items-center justify-center group-data-[collapsible=icon]:hidden">
            <img
              src={LogoFullLight}
              alt="Gente+"
              className="block h-auto max-h-10 w-full max-w-47.5 object-contain dark:hidden"
            />

            <img
              src={LogoFullDark}
              alt="Gente+"
              className="hidden h-auto max-h-10 w-full max-w-47.5 object-contain dark:block"
            />
          </div>

          {/* Logo pequena - Sidebar recolhida */}
          <img
            src={LogoPq}
            alt="Gente+"
            className="hidden size-8 shrink-0 object-contain group-data-[collapsible=icon]:block"
          />
        </>
      ),
      plan: "Central de Gente e Gestão",
    },
  ],

  navMain: [
    {
      title: "Início",
      url: "/",
      icon: <LayoutGridPlus />,
    },
    {
      title: "Nova solicitação",
      url: "/nova-solicitacao",
      icon: <Plus />,
    },
    {
      title: "Minhas solicitações",
      url: "/minhas-solicitacoes",
      icon: <FileUser />,
    },
    {
      title: "Desenvolvimento de pessoas",
      url: "/desenvolvimento-pessoas",
      icon: <GraduationCap />,
    },
    {
      title: "Acompanhar manifestações",
      url: "/acompanhar-manifestacoes",
      icon: <BookOpenIcon />,
    },
    {
      title: "Base de conhecimento",
      url: "/base-conhecimento",
      icon: <Database />,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

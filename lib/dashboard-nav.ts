import {
  CirclePlus,
  HandCoins,
  LayoutDashboard,
  ListChecks,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Role = "admin" | "volunteer" | "donor";

type NavItem = { href: string; label: string; icon: LucideIcon; roles: Role[] };

const items: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "volunteer", "donor"] },
  { href: "/dashboard/all-users", label: "All Users", icon: Users, roles: ["admin"] },
  { href: "/dashboard/my-donation-requests", label: "My Donation Requests", icon: ListChecks, roles: ["donor"] },
  { href: "/dashboard/all-blood-donation-request", label: "All Blood Donation Requests", icon: ListChecks, roles: ["admin", "volunteer"] },
  { href: "/dashboard/create-donation-request", label: "Create Donation Request", icon: CirclePlus, roles: ["admin", "volunteer", "donor"] },
  { href: "/dashboard/funding", label: "Funding", icon: HandCoins, roles: ["admin", "volunteer", "donor"] },
  { href: "/dashboard/profile", label: "Profile", icon: UserRound, roles: ["admin", "volunteer", "donor"] },
];

export function navFor(role: string): NavItem[] {
  const current: Role = role === "admin" || role === "volunteer" ? role : "donor";
  return items.filter((item) => item.roles.includes(current));
}

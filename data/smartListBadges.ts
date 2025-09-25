import type { SmartBadgeItem } from "@/lib/types";
const smartListBadges: SmartBadgeItem[] = [
  { id: "eggs", label: "eggs", icon: { kind: "lucide", name: "Egg" }, href: "/search?query=eggs" },
  { id: "water", label: "water", icon: { kind: "lucide", name: "Droplet" }, href: "/search?query=water" },
  { id: "milk", label: "milk", icon: { kind: "lucide", name: "Milk" }, href: "/search?query=milk" },
  { id: "ice-cream", label: "ice cream", icon: { kind: "lucide", name: "IceCream2" }, href: "/search?query=ice%20cream" },

];
export default smartListBadges
import {
  BespokeIcon,
  InteriorIcon,
  SourcingIcon,
  TurnkeyIcon,
} from "@/components/icons";

export {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  QuoteIcon,
  SearchIcon,
  ShoppingBagIcon as BagIcon,
  StarIcon,
  UserIcon,
} from "@/components/icons";

export function ServiceGlyph({
  type,
  className,
}: {
  type: "bespoke" | "sourcing" | "interior" | "turnkey";
  className?: string;
}) {
  if (type === "bespoke") {
    return <BespokeIcon className={className} />;
  }
  if (type === "sourcing") {
    return <SourcingIcon className={className} />;
  }
  if (type === "interior") {
    return <InteriorIcon className={className} />;
  }
  return <TurnkeyIcon className={className} />;
}

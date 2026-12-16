import { FlatIcon, type IconProps } from "./types";

export function MenuIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <rect x="3" y="5" width="18" height="2.4" rx="1.2" />
      <rect x="3" y="10.8" width="18" height="2.4" rx="1.2" />
      <rect x="3" y="16.6" width="18" height="2.4" rx="1.2" />
    </FlatIcon>
  );
}

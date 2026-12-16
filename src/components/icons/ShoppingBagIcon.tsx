import { FlatIcon, type IconProps } from "./types";

export function ShoppingBagIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2a4.25 4.25 0 0 0-4.25 4.25V7H5.6a1.75 1.75 0 0 0-1.74 1.56l-1.1 10.25A2.75 2.75 0 0 0 5.5 21.8h13a2.75 2.75 0 0 0 2.74-2.99l-1.1-10.25A1.75 1.75 0 0 0 18.4 7h-2.15v-.75A4.25 4.25 0 0 0 12 2Zm2.15 5v-.75a2.15 2.15 0 1 0-4.3 0V7h4.3Zm-5.15 3.75a1 1 0 1 1 2 0v.25a1 1 0 1 1-2 0v-.25Zm5-1a1 1 0 0 0-1 1v.25a1 1 0 1 0 2 0v-.25a1 1 0 0 0-1-1Z"
      />
    </FlatIcon>
  );
}

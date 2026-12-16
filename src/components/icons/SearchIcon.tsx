import { FlatIcon, type IconProps } from "./types";

export function SearchIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.5 3a7.5 7.5 0 1 0 4.61 13.42l4.43 4.44a1.25 1.25 0 0 0 1.77-1.77l-4.44-4.43A7.5 7.5 0 0 0 10.5 3Zm-5 7.5a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z"
      />
    </FlatIcon>
  );
}

import { brand } from "../../config/brand.config";
import { site } from "../../config/site.config";
import { useTheme } from "../../context/theme";
import { asset } from "../../utils/links";
export function Brand({
  href,
  onClick,
}: {
  href: string;
  onClick?: () => void;
}) {
  const { theme } = useTheme();
  return (
    <a className="brand" href={href} onClick={onClick}>
      <img alt="" width="39" height="39" src={asset(brand[theme])} />
      <span>{site.name}</span>
    </a>
  );
}

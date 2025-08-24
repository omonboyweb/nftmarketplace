import { ButtonIcon } from "../components/button-icon";
import { MenuIcon } from "../assets/icons/menu-icon";
export const Header = () => {
  return (
    <div className="container">
      <div className="py-2">
        <h1 className="">header</h1>
        <ButtonIcon className={"w-6 h-6 stroke-amber-50"} size="sm">
          {MenuIcon()}
        </ButtonIcon>
      </div>
    </div>
  );
};

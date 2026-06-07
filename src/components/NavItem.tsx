import Button from "./ui/Button.tsx";
import {Link} from "react-router";

interface NavItemProps {
    itemTitle: string
}

const NavItem = ({itemTitle}: NavItemProps) => {
    return (
        <Link to={`/${itemTitle.toLowerCase()}`}>
            <Button>{itemTitle}</Button>
        </Link>
    )
}

export default NavItem;
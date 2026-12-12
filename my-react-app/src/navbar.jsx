import { NavLink } from "react-router-dom";
import "./navbar.css";

const links = [
    { to: "/", label: "Home", end: true },
    { to: "/SecondPage", label: "Second" },
    { to: "/ThirdPage", label: "Third" },
    { to: "/Todo", label: "To-Do" },
    { to: "/Weather", label: "Weather"},
    { to: "/VideoEmbed", label: "Embed"}
];

function Navbar() {
    return (
        <>
        <div className="navbar-brand">MY FIRST REACT WEBSITE</div>
        <nav className="navbar">
            

            <ul className="navbar-links">
                {links.map((link) => (
                    <li key={link.to}>
                        <NavLink
                            to={link.to}
                            end={link.end}                    // only true for "/"
                            className={({ isActive }) => isActive ? "active" : ""}
                        >
                            {link.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
        </>
    );
}

export default Navbar;
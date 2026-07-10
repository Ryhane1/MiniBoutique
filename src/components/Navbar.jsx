import { NavLink } from "react-router-dom";

function Navbar() {

    return (

        <nav>

            <NavLink to="/">
                Accueil
            </NavLink>

            {" | "}

            <NavLink to="/add">
                Ajouter Produit
            </NavLink>

        </nav>

    );

}

export default Navbar;
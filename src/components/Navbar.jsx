import React from "react";
import { Home, Plus, Shapes } from "lucide-react";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { Link } from "react-router";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container-fluid">
                <Link className="navbar-brand d-flex align-items-center m-0 me-2" to="/">
                    <MenuBookIcon sx={{ mr: 1.5 }} />
                    <span className="fw-bold">Note & Cheatsheet Organizer</span>
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link d-flex align-items-center gap-2" to="/">
                                <Home size={20} />
                                <span>All notes</span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link d-flex align-items-center gap-2" to="/add-note">
                                <Plus size={20} />
                                <span>Add notes</span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link d-flex align-items-center gap-2" to="/subjects">
                                <Shapes size={20} />
                                <span>Subjects</span>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

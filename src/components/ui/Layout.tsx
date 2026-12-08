
import { NavLink, Outlet } from "react-router";

import {
    LayoutDashboard,
    Users,
    FileText,
    Heart,
    MessageCircle,
} from "lucide-react";

export default function Layout() {
    return (
        <div className="app-layout">

            <aside className="sidebar">

                <div className="brand">
                    <MessageCircle size={32} />
                    <div>
                        <h2>Social Media</h2>
                        <span>Management System</span>
                    </div>
                </div>

                <nav className="navigation">

                    <NavLink to="/" end>
                        <LayoutDashboard size={20} />
                        Dashboard
                    </NavLink>

                    <NavLink to="/users">
                        <Users size={20} />
                        Users
                    </NavLink>

                    <NavLink to="/posts">
                        <FileText size={20} />
                        Posts
                    </NavLink>

                    <NavLink to="/interactions">
                        <Heart size={20} />
                        Interactions
                    </NavLink>

                </nav>

                <div className="sidebar-footer">
                    Social Media System
                    <br />
                    Milestone 3
                </div>

            </aside>

            <main className="main-content">
                <Outlet />
            </main>

        </div>
    );
}

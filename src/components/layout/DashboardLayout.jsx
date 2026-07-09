import {
    Award,
    BarChart3,
    GraduationCap,
    LayoutDashboard,
    LogOut,
    Settings,
    UserCog,
    Users
} from "lucide-react";
import { Link } from "react-router-dom";

import "../../styles/layout.css";

export default function DashboardLayout({ title, children }) {

    const menu = [
        {
            name: "Dashboard",
            icon: <LayoutDashboard size={20} />,
            link: "/"
        },
        {
            name: "Cohorts",
            icon: <GraduationCap size={20} />,
            link: "/cohorts"
        },
        {
            name: "Candidates",
            icon: <Users size={20} />,
            link: "/candidates"
        },
        {
            name: "Trainers",
            icon: <UserCog size={20} />,
            link: "/trainers"
        },
        {
            name: "Certificates",
            icon: <Award size={20} />,
            link: "/certificates"
        },
        {
            name: "Reports",
            icon: <BarChart3 size={20} />,
            link: "/reports"
        },
        {
            name: "Settings",
            icon: <Settings size={20} />,
            link: "/settings"
        }
    ];

    return (

        <div className="dashboard">

            {/* Sidebar */}

            <aside className="sidebar">

                <div className="logo">

                    <div className="logo-box">
                        IHFC
                    </div>

                    <div>

                        <h2>KVTTP LMS</h2>

                        <p>Admin Portal</p>

                    </div>

                </div>

                <nav>

                    {

                        menu.map(item => (

                            <Link
                                key={item.name}
                                className="menu-item"
                                to={item.link}
                            >

                                {item.icon}

                                <span>{item.name}</span>

                            </Link>

                        ))

                    }

                </nav>

                <button className="logout">

                    <LogOut size={18} />

                    Logout

                </button>

            </aside>

            {/* Main */}

            <main className="main">

                <header className="topbar">

                    <div>

                        <h1>{title}</h1>

                        <p>

                            IHFC • Kendriya Vidyalaya Teacher Training Programme

                        </p>

                    </div>

                    <div className="admin-profile">

                        <div className="avatar">

                            A

                        </div>

                        <div>

                            <strong>Administrator</strong>

                            <p>admin@ihfc.in</p>

                        </div>

                    </div>

                </header>

                <section className="content">

                    {children}

                </section>

            </main>

        </div>

    );

}
import { NavLink, Link } from "react-router-dom";
import {
    Home,
    ShoppingCart,
    Users,
    Truck,
    Package,
    Tags,
    ArrowDownToLine,
    ArrowUpFromLine,
    ArrowLeftRight,
    Receipt,
    BarChart3,
    UserCog,
    Settings,
    LogOut,
    Wallet,
} from "lucide-react";

export const navItems = [
    {
        section: "MAIN",
        items: [
            {
                title: "Dashboard",
                url: "/",
                icon: Home,
            },
            {
                title: "POS / Desk",
                url: "/pos",
                icon: ShoppingCart,
            },
        ],
    },

    {
        section: "SALES",
        items: [
            {
                title: "Customers",
                url: "/customers",
                icon: Users,
            },
            {
                title: "Sales Orders",
                url: "/sales-orders",
                icon: Receipt,
            },
        ],
    },

    {
        section: "PURCHASES",
        items: [
            {
                title: "Suppliers",
                url: "/suppliers",
                icon: Truck,
            },
            {
                title: "Purchases",
                url: "/purchases",
                icon: Receipt,
            },
        ],
    },

    {
        section: "INVENTORY",
        items: [
            {
                title: "Products",
                url: "/products",
                icon: Package,
            },
            {
                title: "Categories",
                url: "/categories",
                icon: Tags,
            },
            {
                title: "Stock In",
                url: "/stock-in",
                icon: ArrowDownToLine,
            },
            {
                title: "Stock Out",
                url: "/stock-out",
                icon: ArrowUpFromLine,
            },
            {
                title: "Stock Transfer",
                url: "/stock-transfer",
                icon: ArrowLeftRight,
            },
        ],
    },

    {
        section: "FINANCE",
        items: [
            {
                title: "Expenses",
                url: "/expenses",
                icon: Wallet,
            },
        ],
    },

    {
        section: "REPORTS",
        items: [
            {
                title: "Reports",
                url: "/reports",
                icon: BarChart3,
            },
        ],
    },
];

const systemItems = [
    {
        title: "Users & Roles",
        url: "/users",
        icon: UserCog,
    },
    {
        title: "Settings",
        url: "/settings",
        icon: Settings,
    },
    {
        title: "Logout",
        url: "/logout",
        icon: LogOut,
    },
];

function Sidebar() {
    const linkClass =
        "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200";

    return (
        <aside className="h-full w-full overflow-hidden border-r border-slate-200 bg-white text-slate-700 shadow-sm">

            <div className="flex h-full flex-col">

                {/* LOGO */}
                <div className="flex h-20 shrink-0 items-center border-b border-slate-200 px-5">
                    <Link
                        to="/"
                        className="flex items-center gap-3"
                    >
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                            E
                        </span>

                        <div>
                            <h1 className="text-lg font-bold tracking-tight text-slate-800">
                                MyERP
                            </h1>

                            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                                Business Management
                            </p>
                        </div>
                    </Link>
                </div>

                {/* NAVIGATION */}
                <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">

                    {navItems.map((section) => (
                        <div
                            key={section.section}
                            className="mb-6"
                        >

                            {/* SECTION TITLE */}
                            <h2 className="mb-2 px-3 text-[10px] font-bold tracking-widest text-slate-400">
                                {section.section}
                            </h2>

                            {/* SECTION ITEMS */}
                            <ul className="space-y-1">

                                {section.items.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <li key={item.title}>

                                            <NavLink
                                                to={item.url}
                                                end={item.url === "/"}
                                                className={({ isActive }) =>
                                                    `${linkClass} ${
                                                        isActive
                                                            ? "bg-blue-50 text-blue-600"
                                                            : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                                                    }`
                                                }
                                            >
                                                {({ isActive }) => (
                                                    <>
                                                        <span
                                                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-md transition-colors ${
                                                                isActive
                                                                    ? "bg-blue-100 text-blue-600"
                                                                    : "text-slate-400 group-hover:text-blue-600"
                                                            }`}
                                                        >
                                                            <Icon size={18} />
                                                        </span>

                                                        <span>
                                                            {item.title}
                                                        </span>
                                                    </>
                                                )}
                                            </NavLink>

                                        </li>
                                    );
                                })}

                            </ul>

                        </div>
                    ))}

                </div>

                {/* SYSTEM */}
                <div className="shrink-0 border-t border-slate-200 px-3 py-4">

                    <h2 className="mb-2 px-3 text-[10px] font-bold tracking-widest text-slate-400">
                        SYSTEM
                    </h2>

                    <ul className="space-y-1">

                        {systemItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <li key={item.title}>

                                    <Link
                                        to={item.url}
                                        className={`${linkClass} text-slate-600 hover:bg-slate-50 hover:text-blue-600`}
                                    >
                                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-slate-400">
                                            <Icon size={18} />
                                        </span>

                                        <span>
                                            {item.title}
                                        </span>
                                    </Link>

                                </li>
                            );
                        })}

                    </ul>

                </div>

            </div>

        </aside>
    );
}

export default Sidebar;



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import VendorRegister from "./VendorRegister";

type PageType =
    | "Overview"
    | "My Business"
    | "Post Events"
    | "My Services";

function VendorDashboard() {
    const navigate = useNavigate();

    const [activePage, setActivePage] = useState<PageType>("Overview");
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const email =
        localStorage.getItem("UserEmail") ||
        localStorage.getItem("eventMapEmail") ||
        "Vendor";

    function doLogout() {
        localStorage.removeItem("UserEmail");
        localStorage.removeItem("UserType");
        localStorage.removeItem("Token");

        localStorage.removeItem("eventMapEmail");
        localStorage.removeItem("eventMapUserType");
        localStorage.removeItem("eventMapToken");

        navigate("/login");
    }

    const menuItems = [
        { name: "Overview" as PageType, icon: "⌂" },
        { name: "My Business" as PageType, icon: "♧" },
        { name: "Post Events" as PageType, icon: "▣" },
        { name: "My Services" as PageType, icon: "◇" }
    ];

    const workspaceCards = [
        {
            title: "My Business",
            description:
                "Manage your business profile and keep your information updated.",
            action: "Update Business",
            icon: "♧",
            page: "My Business" as PageType
        },
        {
            title: "Post Events",
            description:
                "Manage your event opportunities and business activities.",
            action: "Manage Events",
            icon: "▣",
            page: "Post Events" as PageType
        },
        {
            title: "My Services",
            description:
                "Manage the services offered by your business.",
            action: "Explore Services",
            icon: "◇",
            page: "My Services" as PageType
        }
    ];

    return (
        <div className="min-h-screen bg-[#FAF7F2] flex text-[#3D2630]">

            {/* SIDEBAR */}
            <aside
                className={`relative min-h-screen shrink-0 bg-[#4B1D2A] text-white flex flex-col transition-all duration-300 ${sidebarOpen ? "w-[270px]" : "w-[76px]"
                    }`}
            >

                {/* BRAND + TOGGLE */}
                <div
                    className={`flex items-center border-b border-white/10 ${sidebarOpen
                            ? "justify-between px-6 py-7"
                            : "justify-center px-3 py-6"
                        }`}
                >
                    {sidebarOpen && (
                        <div>
                            <h1 className="text-3xl font-serif font-bold tracking-wide">
                                Parvya<span className="text-[#D8B7B0]">.</span>
                            </h1>

                            <p className="text-[10px] uppercase tracking-[3px] text-white/50 mt-2">
                                Celebrate beautifully
                            </p>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                        className="w-10 h-10 shrink-0 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-2xl text-[#E8D8C8] transition"
                    >
                        ⋯
                    </button>
                </div>

                {/* USER PROFILE */}
                <div
                    className={`border-b border-white/10 ${sidebarOpen ? "px-6 py-7" : "px-3 py-6"
                        }`}
                >
                    <div
                        className={`flex items-center ${sidebarOpen ? "gap-4" : "justify-center"
                            }`}
                    >
                        <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#D8B7B0] text-[#4B1D2A] flex items-center justify-center text-xl font-serif font-bold">
                            V
                        </div>

                        {sidebarOpen && (
                            <div className="min-w-0">
                                <h2 className="font-semibold text-white text-sm">
                                    Vendor Account
                                </h2>

                                <p className="text-xs text-white/55 mt-1 break-all">
                                    {email}
                                </p>
                            </div>
                        )}
                    </div>

                    {sidebarOpen && (
                        <div className="mt-5 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 text-xs text-[#E8D8C8]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D8B7B0]" />
                            Business Partner
                        </div>
                    )}
                </div>

                {/* NAVIGATION */}
                <nav
                    className={`flex-1 py-6 ${sidebarOpen ? "px-4" : "px-3"
                        }`}
                >
                    {sidebarOpen && (
                        <p className="px-4 mb-4 text-[10px] uppercase tracking-[2px] text-white/40">
                            Workspace
                        </p>
                    )}

                    <div className="space-y-2">
                        {menuItems.map((item) => (
                            <button
                                key={item.name}
                                type="button"
                                title={!sidebarOpen ? item.name : undefined}
                                onClick={() => setActivePage(item.name)}
                                className={`w-full flex items-center ${sidebarOpen
                                        ? "gap-4 px-4"
                                        : "justify-center px-2"
                                    } py-3.5 rounded-xl text-left transition-all duration-200 ${activePage === item.name
                                        ? "bg-[#FAF7F2] text-[#4B1D2A] shadow-md font-semibold"
                                        : "text-white/70 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                <span className="w-7 shrink-0 text-center text-xl">
                                    {item.icon}
                                </span>

                                {sidebarOpen && (
                                    <>
                                        <span className="text-sm whitespace-nowrap">
                                            {item.name}
                                        </span>

                                        {activePage === item.name && (
                                            <span className="ml-auto text-[#9B4A59] text-lg">
                                                ›
                                            </span>
                                        )}
                                    </>
                                )}
                            </button>
                        ))}
                    </div>
                </nav>

                {/* SIDEBAR FOOTER */}
                <div
                    className={`border-t border-white/10 ${sidebarOpen ? "p-5" : "p-3"
                        }`}
                >
                    {sidebarOpen && (
                        <div className="rounded-2xl bg-white/10 border border-white/10 p-4 mb-5">
                            <p className="text-sm font-serif font-semibold text-[#E8D8C8]">
                                Your Business Matters
                            </p>

                            <p className="text-xs text-white/50 mt-2 leading-relaxed">
                                Showcase your talent and connect with people
                                planning beautiful celebrations.
                            </p>
                        </div>
                    )}

                    {/* SIGN OUT */}
                    <button
                        type="button"
                        onClick={doLogout}
                        title={!sidebarOpen ? "Sign Out" : undefined}
                        className={`group w-full flex items-center ${sidebarOpen
                                ? "justify-between px-4"
                                : "justify-center px-2"
                            } gap-3 rounded-full border border-[#D8B7B0]/40 bg-[#FAF7F2] py-3 text-sm font-semibold text-[#4B1D2A] shadow-sm transition-all duration-300 hover:bg-[#D8B7B0]`}
                    >
                        <span
                            className={`flex items-center ${sidebarOpen ? "gap-3" : "justify-center"
                                }`}
                        >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1E4E0] text-[#7B2635] group-hover:bg-[#4B1D2A] group-hover:text-white">
                                ↪
                            </span>

                            {sidebarOpen && "Sign Out"}
                        </span>

                        {sidebarOpen && (
                            <span className="text-lg text-[#9B4A59]">
                                →
                            </span>
                        )}
                    </button>

                    {sidebarOpen && (
                        <p className="mt-4 text-center text-[10px] tracking-wide text-white/30">
                            PARVYA · CELEBRATE BEAUTIFULLY
                        </p>
                    )}
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 min-w-0">

                {/* TOP HEADER */}
                <header className="bg-[#FFFCF8] border-b border-[#E8D8C8]/70 px-5 md:px-10 py-5 flex justify-between items-center">

                    <div>
                        <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                            Parvya / Workspace
                        </p>

                        <h2 className="text-2xl font-serif font-bold text-[#4B1D2A] mt-1">
                            {activePage}
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-semibold text-[#4B1D2A]">
                                Welcome back
                            </p>

                            <p className="text-xs text-[#9A8588] mt-1">
                                Your business journey
                            </p>
                        </div>

                        <div className="w-11 h-11 rounded-full bg-[#E8D8C8] border border-[#D8B7B0] text-[#4B1D2A] flex items-center justify-center font-serif font-bold">
                            V
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <div className="p-5 md:p-10 max-w-[1500px] mx-auto">

                    {/* OVERVIEW */}
                    {activePage === "Overview" && (
                        <div>
                            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#7B2635] via-[#632332] to-[#4B1D2A] p-7 md:p-12 text-white shadow-lg">

                                <div className="relative z-10 max-w-2xl">
                                    <p className="text-xs uppercase tracking-[3px] text-[#E8CFCB]">
                                        Welcome to Parvya
                                    </p>

                                    <h1 className="text-3xl md:text-5xl font-serif font-bold leading-tight mt-5">
                                        Your Business,
                                        <br />
                                        Our Celebration Story.
                                    </h1>

                                    <p className="mt-5 max-w-lg text-sm md:text-base leading-relaxed text-white/75">
                                        Showcase your business, highlight
                                        your services and connect with
                                        people looking for the perfect
                                        vendors for their special celebrations.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => setActivePage("My Business")}
                                        className="mt-8 inline-flex items-center gap-3 bg-[#FAF7F2] text-[#4B1D2A] px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-white hover:shadow-lg transition-all"
                                    >
                                        Manage My Business →
                                    </button>
                                </div>

                                <div className="absolute -right-24 -bottom-32 w-80 h-80 rounded-full border-[40px] border-white/5" />
                                <div className="absolute right-16 top-10 w-36 h-36 rounded-full border border-white/10" />
                                <div className="absolute right-28 bottom-12 w-3 h-3 rounded-full bg-[#D8B7B0]/60" />
                            </div>

                            <div className="mt-10 mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                                <div>
                                    <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                                        Your personal space
                                    </p>

                                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#4B1D2A] mt-2">
                                        Your Business Workspace
                                    </h2>
                                </div>

                                <p className="text-sm text-[#9A8588]">
                                    Everything in one place
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                                {workspaceCards.map((item) => (
                                    <button
                                        key={item.title}
                                        type="button"
                                        onClick={() => setActivePage(item.page)}
                                        className="group bg-[#FFFCF8] border border-[#E8D8C8] p-6 md:p-7 rounded-3xl text-left hover:border-[#B87983] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                    >
                                        <div className="w-14 h-14 rounded-2xl bg-[#F1E4E0] text-[#7B2635] flex items-center justify-center text-2xl">
                                            {item.icon}
                                        </div>

                                        <h3 className="text-lg font-serif font-bold text-[#4B1D2A] mt-5">
                                            {item.title}
                                        </h3>

                                        <p className="text-sm text-[#9A8588] leading-relaxed mt-2">
                                            {item.description}
                                        </p>

                                        <div className="mt-6 flex items-center justify-between text-sm font-semibold text-[#7B2635]">
                                            {item.action}
                                            <span className="text-xl group-hover:translate-x-1 transition-transform">
                                                →
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <div className="mt-8 rounded-3xl bg-[#F1E4E0] border border-[#E5D0CC] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
                                <div className="w-12 h-12 shrink-0 rounded-full bg-[#7B2635] text-[#FAF7F2] flex items-center justify-center text-xl">
                                    ✦
                                </div>

                                <div>
                                    <h3 className="font-serif font-bold text-lg text-[#4B1D2A]">
                                        Make Your Business Stand Out
                                    </h3>

                                    <p className="text-sm text-[#805D65] leading-relaxed mt-2">
                                        Keep your business profile updated
                                        and let customers discover your
                                        services for their special occasions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* MY BUSINESS */}
                    {activePage === "My Business" && (
                        <div className="bg-[#FFFCF8] border border-[#E8D8C8] rounded-3xl p-5 md:p-9 shadow-sm">
                            <div className="mb-7">
                                <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                                    Business Information
                                </p>

                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#4B1D2A] mt-2">
                                    My Business
                                </h2>

                                <p className="text-sm text-[#9A8588] mt-2">
                                    Manage your business profile and registration details.
                                </p>
                            </div>

                            <VendorRegister />
                        </div>
                    )}

                    {/* POST EVENTS */}
                    {activePage === "Post Events" && (
                        <div className="bg-[#FFFCF8] border border-[#E8D8C8] rounded-3xl p-5 md:p-9 shadow-sm">
                            <div className="mb-7">
                                <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                                    Event Management
                                </p>

                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#4B1D2A] mt-2">
                                    Post Events
                                </h2>

                                <p className="text-sm text-[#9A8588] mt-2">
                                    Manage your event opportunities and business activities.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-[#F1E4E0] border border-[#E5D0CC] p-6 md:p-8">
                                <div className="w-14 h-14 rounded-2xl bg-[#7B2635] text-white flex items-center justify-center text-2xl">
                                    ▣
                                </div>

                                <h3 className="font-serif font-bold text-lg text-[#4B1D2A] mt-5">
                                    Your Event Space
                                </h3>

                                <p className="text-sm text-[#805D65] mt-2 leading-relaxed">
                                    Your event management section will appear here.
                                    You can use this space to manage your event opportunities.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* MY SERVICES */}
                    {activePage === "My Services" && (
                        <div className="bg-[#FFFCF8] border border-[#E8D8C8] rounded-3xl p-5 md:p-9 shadow-sm">
                            <div className="mb-7">
                                <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                                    Service Management
                                </p>

                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#4B1D2A] mt-2">
                                    My Services
                                </h2>

                                <p className="text-sm text-[#9A8588] mt-2">
                                    Manage the services offered by your business.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-[#F1E4E0] border border-[#E5D0CC] p-6 md:p-8">
                                <div className="w-14 h-14 rounded-2xl bg-[#7B2635] text-white flex items-center justify-center text-2xl">
                                    ◇
                                </div>

                                <h3 className="font-serif font-bold text-lg text-[#4B1D2A] mt-5">
                                    Your Services Space
                                </h3>

                                <p className="text-sm text-[#805D65] mt-2 leading-relaxed">
                                    Your services management section will appear here.
                                    Manage the services you offer to your customers.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* FOOTER */}
                <footer className="border-t border-[#E8D8C8] px-5 md:px-10 py-5 text-center">
                    <p className="text-xs text-[#9A8588]">
                        © {new Date().getFullYear()} Parvya.
                        Moments Made Meaningful.
                    </p>
                </footer>
            </main>
        </div>
    );
}

export default VendorDashboard;

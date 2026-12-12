
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    const userType = localStorage.getItem("UserType");

    const isHomePage = location.pathname === "/";
    const isLoginPage = location.pathname === "/login";
    const isSignupPage = location.pathname === "/signup";

    const isDashboard =
        location.pathname === "/CitizenDashboard" ||
        location.pathname === "/VendorDashboard";

    const isOtherPage =
        !isHomePage &&
        !isLoginPage &&
        !isSignupPage &&
        !isDashboard;

    function doLogout() {
        localStorage.removeItem("UserEmail");
        localStorage.removeItem("UserType");
        localStorage.removeItem("Token");

        localStorage.removeItem("eventMapEmail");
        localStorage.removeItem("eventMapUserType");
        localStorage.removeItem("eventMapToken");

        navigate("/login");
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b border-[#E8D8C8] bg-[#FFFCF8]/95 backdrop-blur-md">

            <div className="flex w-full items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                {/* LEFT - LOGO */}
                <div className="shrink-0">
                    <Logo />
                </div>

                {/* CENTER - NAVIGATION */}
                {isHomePage && (
                    <nav className="hidden items-center justify-center gap-7 lg:flex xl:gap-10">
                        <Link
                            to="/#occasions"
                            className="text-sm font-medium text-[#4B1D2A] transition hover:text-[#9B4A59]"
                        >
                            Occasions
                        </Link>

                        <Link
                            to="/#vendors"
                            className="text-sm font-medium text-[#4B1D2A] transition hover:text-[#9B4A59]"
                        >
                            Find Vendors
                        </Link>

                        <Link
                            to="/#services"
                            className="text-sm font-medium text-[#4B1D2A] transition hover:text-[#9B4A59]"
                        >
                            Services
                        </Link>

                        <Link
                            to="/#inspiration"
                            className="text-sm font-medium text-[#4B1D2A] transition hover:text-[#9B4A59]"
                        >
                            Inspiration
                        </Link>
                    </nav>
                )}

                {/* RIGHT - PAGE BUTTONS */}
                <div className="ml-auto flex shrink-0 items-center justify-end gap-3">

                    {/* HOME PAGE */}
                    {isHomePage && (
                        <>
                            <Link
                                to="/login"
                                className="px-3 py-2 text-sm font-semibold text-[#4B1D2A] transition hover:text-[#9B4A59]"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                className="rounded-full bg-[#4B1D2A] px-5 py-3 text-sm font-medium text-[#FFFCF8] transition hover:bg-[#9B4A59]"
                            >
                                Sign Up →
                            </Link>
                        </>
                    )}

                    {/* LOGIN PAGE */}
                    {isLoginPage && (
                        <Link
                            to="/signup"
                            className="rounded-full bg-[#4B1D2A] px-6 py-3 text-sm font-medium text-[#FFFCF8] transition hover:bg-[#9B4A59]"
                        >
                            Sign Up →
                        </Link>
                    )}

                    {/* SIGNUP PAGE */}
                    {isSignupPage && (
                        <Link
                            to="/login"
                            className="rounded-full bg-[#4B1D2A] px-6 py-3 text-sm font-medium text-[#FFFCF8] transition hover:bg-[#9B4A59]"
                        >
                            Login →
                        </Link>
                    )}

                    {/* DASHBOARD PAGES */}
                    {isDashboard && (
                        <button
                            type="button"
                            onClick={doLogout}
                            className="rounded-full border border-[#4B1D2A] px-6 py-3 text-sm font-semibold text-[#4B1D2A] transition hover:bg-[#4B1D2A] hover:text-[#FFFCF8]"
                        >
                            Logout
                        </button>
                    )}

                    {/* OTHER PAGES */}
                    {isOtherPage && (
                        <Link
                            to={
                                userType === "Vendor"
                                    ? "/VendorDashboard"
                                    : "/CitizenDashboard"
                            }
                            className="rounded-full bg-[#4B1D2A] px-5 py-3 text-sm font-medium text-[#FFFCF8] transition hover:bg-[#9B4A59]"
                        >
                            Back to Dashboard →
                        </Link>
                    )}

                </div>
            </div>
        </header>
    );
}

export default Navbar;

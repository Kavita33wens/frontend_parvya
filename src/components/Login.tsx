
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Login() {
//     const [emailid, setEmailid] = useState("");
//     const [pwd, setPwd] = useState("");
//     const [showPassword, setShowPassword] = useState(false);
//     const [message, setMessage] = useState("");
//     const [success, setSuccess] = useState(false);
//     const [loading, setLoading] = useState(false);
//     const [utype, setUtype] = useState("");
    
//     const navigate = useNavigate();
//     async function doLogin(e: React.FormEvent<HTMLFormElement>) {
//         e.preventDefault();

//         setMessage("");
//         setSuccess(false);
//         setUtype("");

//         try {
//             setLoading(true);

//             const res = await axios.post(
//                 "http://localhost:2002/user/login",
//                 {
//                     emailid: emailid.trim(),
//                     pwd: pwd
//                 }
//             );

//             setMessage(res.data.msg);

//             if (res.data.status === true) {
//                 setSuccess(true);
//                 setUtype(res.data.utype);
//                 setPwd("");

//                 // Save logged-in user details
//                 localStorage.setItem("UserEmail", res.data.emailid);
//                 localStorage.setItem("UserType", res.data.utype);

//                 // Save JWT Token
//                 localStorage.setItem("Token", res.data.token);

//                 if (res.data.utype === "Vendor") {
//                     navigate("/VendorDashboard");
//                 }
//                 else if (res.data.utype === "Customer") {
//                     navigate("/CitizenDashboard");
//                 }
//             }
//         }
//         catch (err: any) {
//             setMessage(
//                 err.response?.data?.msg || "Login failed. Please try again."
//             );
//         }
//         finally {
//             setLoading(false);
//         }
//     }

//     return (
//         <div className="min-h-screen bg-[#f5f5ed] flex items-center justify-center p-4 md:p-7">

//             <div className="w-full max-w-7xl min-h-[680px] bg-white rounded-[30px] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

//                 {/* LEFT IMAGE SECTION */}

//                 <div
//                     className="relative min-h-[400px] lg:min-h-full bg-cover bg-center flex flex-col justify-between p-8 md:p-12"
//                     style={{
//                         backgroundImage: "linear-gradient(to bottom, rgba(20,42,27,0.25), rgba(15,35,23,0.78)), url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85')"
//                     }}
//                 >
//                     <div>
//                         <h1 className="text-4xl font-bold text-white">
//                             Event<span className="text-[#c9e4b7]">Map</span>
//                         </h1>
//                         <p className="text-sm text-white/80 tracking-[3px] mt-2">
//                             DISCOVER · PLAN · CELEBRATE
//                         </p>
//                     </div>

//                     <div className="max-w-lg">
//                         <p className="text-[#d9edc9] text-sm uppercase tracking-[4px] mb-4">
//                             Welcome Back
//                         </p>

//                         <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
//                             Your Next <br />
//                             Celebration Awaits.
//                         </h2>

//                         <p className="text-white/85 mt-5 text-lg leading-relaxed">
//                             Sign in to explore trusted vendors, manage your
//                             favourites and make every celebration special.
//                         </p>

//                         <div className="flex flex-wrap gap-6 mt-9 text-white text-sm">
//                             <div>
//                                 <span className="text-2xl">✦</span>
//                                 <p>Explore Events</p>
//                             </div>
//                             <div>
//                                 <span className="text-2xl">♡</span>
//                                 <p>Saved Vendors</p>
//                             </div>
//                             <div>
//                                 <span className="text-2xl">☆</span>
//                                 <p>Discover More</p>
//                             </div>
//                         </div>
//                     </div>

//                     <p className="text-white/70 text-xs tracking-wider">
//                         WHERE EVERY DETAIL BECOMES A MEMORY
//                     </p>
//                 </div>


//                 {/* RIGHT LOGIN SECTION */}

//                 <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14 bg-[#fffefa]">

//                     <div className="w-full max-w-md">

//                         <div className="text-center mb-10">
//                             <div className="w-16 h-16 rounded-2xl bg-[#e8f0e4] flex items-center justify-center text-3xl mx-auto mb-5">
//                                 ✿
//                             </div>

//                             <p className="text-[#66836a] text-sm font-semibold tracking-[3px] uppercase">
//                                 Your EventMap Journey
//                             </p>

//                             <h2 className="text-4xl font-serif font-bold text-[#24452d] mt-3">
//                                 Welcome Back!
//                             </h2>

//                             <p className="text-gray-500 mt-3">
//                                 Login to continue your celebration journey.
//                             </p>
//                         </div>


//                         <form onSubmit={doLogin} className="space-y-6">

//                             {/* EMAIL */}

//                             <div>
//                                 <label className="block text-sm font-semibold text-[#35533b] mb-2">
//                                     Email Address
//                                 </label>

//                                 <div className="flex items-center border border-[#dce5d8] rounded-xl px-4 bg-white focus-within:border-[#63866a] focus-within:ring-4 focus-within:ring-[#e7f0e4] transition">
//                                     <span className="text-[#66836a] text-xl">✉</span>

//                                     <input
//                                         type="email"
//                                         required
//                                         value={emailid}
//                                         onChange={(e) => setEmailid(e.target.value)}
//                                         placeholder="Enter your registered email"
//                                         className="w-full p-4 outline-none bg-transparent text-gray-700"
//                                     />
//                                 </div>
//                             </div>


//                             {/* PASSWORD */}

//                             <div>
//                                 <label className="block text-sm font-semibold text-[#35533b] mb-2">
//                                     Password
//                                 </label>

//                                 <div className="flex items-center border border-[#dce5d8] rounded-xl px-4 bg-white focus-within:border-[#63866a] focus-within:ring-4 focus-within:ring-[#e7f0e4] transition">
//                                     <span className="text-[#66836a] text-xl">♙</span>

//                                     <input
//                                         type={showPassword ? "text" : "password"}
//                                         required
//                                         value={pwd}
//                                         onChange={(e) => setPwd(e.target.value)}
//                                         placeholder="Enter your password"
//                                         className="w-full p-4 outline-none bg-transparent text-gray-700"
//                                     />

//                                     <button
//                                         type="button"
//                                         onClick={() => setShowPassword(!showPassword)}
//                                         className="text-sm font-semibold text-[#55785b]"
//                                     >
//                                         {showPassword ? "Hide" : "Show"}
//                                     </button>
//                                 </div>
//                             </div>


//                             {/* MESSAGE */}

//                             {message && (
//                                 <div className={`p-4 rounded-xl text-sm font-medium ${success
//                                         ? "bg-green-50 text-green-700 border border-green-200"
//                                         : "bg-red-50 text-red-700 border border-red-200"
//                                     }`}>
//                                     {success ? "✓ " : "! "}
//                                     {message}

//                                     {success && utype && (
//                                         <p className="mt-2 font-bold">
//                                             Account Type: {utype}
//                                         </p>
//                                     )}
//                                 </div>
//                             )}


//                             {/* LOGIN BUTTON */}

//                             <button
//                                 type="submit"
//                                 disabled={loading}
//                                 className="w-full py-4 rounded-xl bg-gradient-to-r from-[#315c3a] to-[#638c66] text-white font-bold text-lg shadow-lg hover:shadow-xl hover:from-[#264c30] hover:to-[#527b57] transition duration-300 disabled:opacity-60"
//                             >
//                                 {loading ? "Signing In..." : "Login to EventMap  →"}
//                             </button>

//                         </form>


//                         <div className="flex items-center gap-3 my-7">
//                             <div className="h-px bg-gray-200 flex-1"></div>
//                             <span className="text-xs text-gray-400">
//                                 EVENTMAP COMMUNITY
//                             </span>
//                             <div className="h-px bg-gray-200 flex-1"></div>
//                         </div>


//                         <p className="text-center text-sm text-gray-600">
//                             Your celebrations are waiting for you!
//                         </p>

//                         <p className="text-center text-xs text-gray-400 mt-7">
//                             © 2026 EventMap · Discover. Plan. Celebrate.
//                         </p>

//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// }

// export default Login;


import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const [emailid, setEmailid] = useState("");
    const [pwd, setPwd] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [utype, setUtype] = useState("");

    const navigate = useNavigate();

    async function doLogin(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setMessage("");
        setSuccess(false);
        setUtype("");

        try {
            setLoading(true);

            const res = await axios.post(
                "http://localhost:2002/user/login",
                {
                    emailid: emailid.trim(),
                    pwd: pwd
                }
            );

            setMessage(res.data.msg);

            if (res.data.status === true) {
                setSuccess(true);
                setUtype(res.data.utype);
                setPwd("");

                // Save logged-in user details
                localStorage.setItem("UserEmail", res.data.emailid);
                localStorage.setItem("UserType", res.data.utype);

                // Save JWT Token
                localStorage.setItem("Token", res.data.token);

                if (res.data.utype === "Vendor") {
                    navigate("/VendorDashboard");
                }
                else if (res.data.utype === "Citizen") {
                    navigate("/CitizenDashboard");
                }
            }
        }
        catch (err: any) {
            setMessage(
                err.response?.data?.msg ||
                "Login failed. Please try again."
            );
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#F4ECE7] flex items-center justify-center p-4 md:p-7">

            {/* MAIN OUTER BOX */}
            <div className="w-full max-w-7xl min-h-170 bg-[#FFFCF8] rounded-4xl shadow-[0_30px_90px_rgba(75,29,42,0.16)] overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-[#E4D3CC]">

                {/* LEFT IMAGE SECTION */}
                <div
                    className="relative min-h-105 lg:min-h-full bg-cover bg-center flex flex-col justify-between p-8 md:p-12 rounded-3xl overflow-hidden m-3 md:m-5"
                    style={{
                        backgroundImage:
                            "linear-gradient(to bottom, rgba(75,29,42,0.25), rgba(50,19,31,0.92)), url('https://www.slubnewpadki.pl/img/BLOK1.png')"
                    }}
                >

                    {/* BRAND */}
                    <div>
                        <Link
                            to="/"
                            className="text-3xl font-serif font-bold text-white tracking-tight"
                        >
                            Parvya
                            <span className="text-[#E8C8C2]">.</span>
                        </Link>

                        <p className="text-xs text-white/75 tracking-[3px] mt-2 uppercase">
                            Discover · Plan · Celebrate
                        </p>
                    </div>

                    {/* IMAGE TEXT */}
                    <div className="max-w-lg">

                        <p className="text-[#E8C8C2] text-sm uppercase tracking-[4px] mb-4">
                            Welcome Back
                        </p>

                        <h1 className="text-4xl md:text-5xl font-serif font-medium text-white leading-tight">
                            Your Next
                            <br />
                            Celebration
                            <br />
                            <span className="italic text-[#E8C8C2]">
                                Awaits.
                            </span>
                        </h1>

                        <p className="text-white/80 mt-5 text-sm md:text-base leading-7 max-w-md">
                            Sign in to explore trusted vendors, manage your
                            favourites and make every celebration special.
                        </p>

                        {/* FEATURES */}
                        <div className="flex flex-wrap gap-6 mt-9 text-white text-sm">

                            <div>
                                <span className="text-2xl text-[#E8C8C2]">✦</span>
                                <p className="mt-1">Explore Events</p>
                            </div>

                            <div>
                                <span className="text-2xl text-[#E8C8C2]">♡</span>
                                <p className="mt-1">Saved Vendors</p>
                            </div>

                            <div>
                                <span className="text-2xl text-[#E8C8C2]">☆</span>
                                <p className="mt-1">Discover More</p>
                            </div>

                        </div>

                    </div>

                    <p className="text-white/65 text-xs tracking-wider uppercase">
                        Where every detail becomes a memory
                    </p>

                </div>

                {/* RIGHT LOGIN SECTION */}
                <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

                    <div className="w-full max-w-md">

                        {/* FORM HEADING */}
                        <div className="text-center mb-10">

                            <div className="w-16 h-16 rounded-2xl bg-[#F5E8E6] flex items-center justify-center text-3xl text-[#7B2635] mx-auto mb-5">
                                ✿
                            </div>

                            <p className="text-[#A06B73] text-xs font-semibold tracking-[3px] uppercase">
                                Your Parvya Journey
                            </p>

                            <h2 className="text-4xl font-serif font-medium text-[#4B1D2A] mt-3">
                                Welcome Back!
                            </h2>

                            <p className="text-[#8B7775] text-sm mt-3 leading-6">
                                Login to continue your celebration journey.
                            </p>

                        </div>

                        {/* LOGIN FORM */}
                        <form onSubmit={doLogin} className="space-y-6">

                            {/* EMAIL */}
                            <div>
                                <label className="block text-xs font-bold tracking-wide text-[#4B1D2A] mb-2">
                                    EMAIL ADDRESS
                                </label>

                                <div className="flex items-center border border-[#E8D8D2] rounded-xl px-4 bg-[#FBF5F1] focus-within:border-[#7B2635] focus-within:ring-4 focus-within:ring-[#F5E8E6] transition">

                                    <span className="text-[#7B2635] text-xl">
                                        ✉
                                    </span>

                                    <input
                                        type="email"
                                        required
                                        value={emailid}
                                        onChange={(e) => setEmailid(e.target.value)}
                                        placeholder="Enter your registered email"
                                        className="w-full p-4 outline-none bg-transparent text-sm text-[#4B1D2A] placeholder:text-[#B5A09B]"
                                    />

                                </div>
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label className="block text-xs font-bold tracking-wide text-[#4B1D2A] mb-2">
                                    PASSWORD
                                </label>

                                <div className="flex items-center border border-[#E8D8D2] rounded-xl px-4 bg-[#FBF5F1] focus-within:border-[#7B2635] focus-within:ring-4 focus-within:ring-[#F5E8E6] transition">

                                    <span className="text-[#7B2635] text-xl">
                                        ♙
                                    </span>

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={pwd}
                                        onChange={(e) => setPwd(e.target.value)}
                                        placeholder="Enter your password"
                                        className="w-full p-4 outline-none bg-transparent text-sm text-[#4B1D2A] placeholder:text-[#B5A09B]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="text-xs font-bold text-[#7B2635] hover:text-[#4B1D2A]"
                                    >
                                        {showPassword ? "HIDE" : "SHOW"}
                                    </button>

                                </div>
                            </div>

                            {/* MESSAGE */}
                            {message && (
                                <div
                                    className={`p-4 rounded-xl text-sm font-medium ${success
                                            ? "bg-green-50 text-green-700 border border-green-200"
                                            : "bg-red-50 text-red-700 border border-red-200"
                                        }`}
                                >
                                    {success ? "✓ " : "! "}
                                    {message}

                                    {success && utype && (
                                        <p className="mt-2 font-bold">
                                            Account Type: {utype}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* LOGIN BUTTON */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 rounded-full bg-[#7B2635] text-white font-bold text-sm tracking-wide shadow-lg hover:bg-[#4B1D2A] hover:shadow-xl transition duration-300 disabled:opacity-60"
                            >
                                {loading
                                    ? "Signing In..."
                                    : "Login to Parvya →"}
                            </button>

                        </form>

                        {/* DIVIDER */}
                        <div className="flex items-center gap-3 my-7">

                            <div className="h-px bg-[#EADDD6] flex-1"></div>

                            <span className="text-[10px] text-[#B09A95] tracking-[2px]">
                                PARVYA COMMUNITY
                            </span>

                            <div className="h-px bg-[#EADDD6] flex-1"></div>

                        </div>

                        <p className="text-center text-sm text-[#8B7775]">
                            Your celebrations are waiting for you!
                        </p>

                        {/* SIGNUP LINK */}
                        <p className="text-center text-sm text-[#8B7775] mt-6">
                            Don't have an account?

                            <Link
                                to="/signup"
                                className="font-bold text-[#7B2635] ml-2 hover:underline"
                            >
                                Sign Up
                            </Link>
                        </p>

                        {/* FOOTER */}
                        <p className="text-center text-xs text-[#B09A95] mt-7">
                            © 2026 Parvya · Discover. Plan. Celebrate.
                        </p>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;

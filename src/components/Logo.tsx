import { Link } from "react-router-dom";

function Logo({ footer = false }: { footer?: boolean }) {
    return (
        <Link to="/" className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8A7B1] bg-[#4B1D3F]">

                <svg
                    viewBox="0 0 100 100"
                    className="h-7 w-7"
                    fill="none"
                >
                    <path
                        d="M50 5C67 26 67 39 50 50C33 39 33 26 50 5Z"
                        fill="#E8D9C1"
                    />

                    <path
                        d="M95 50C74 67 61 67 50 50C61 33 74 33 95 50Z"
                        fill="#E8D9C1"
                    />

                    <path
                        d="M50 95C33 74 33 61 50 50C67 61 67 74 50 95Z"
                        fill="#E8D9C1"
                    />

                    <path
                        d="M5 50C26 33 39 33 50 50C39 67 26 67 5 50Z"
                        fill="#E8D9C1"
                    />

                    <circle
                        cx="50"
                        cy="50"
                        r="10"
                        fill="#D8A7B1"
                    />
                </svg>

            </div>

            <div>
                <span
                    className={`block font-serif text-2xl tracking-[2px] ${footer
                        ? "text-[#E8D9C1]"
                        : "text-[#4B1D3F]"
                        }`}
                >
                    parvya
                </span>

                <span
                    className={`block text-[9px] uppercase tracking-[2px] ${footer
                        ? "text-[#D8A7B1]"
                        : "text-[#80636F]"
                        }`}
                >
                    Moments made meaningful
                </span>
            </div>

        </Link>
    );
}
export default Logo;
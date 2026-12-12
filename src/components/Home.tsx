
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Logo from "./Logo";
const occasions = [
    {
        name: "Weddings",
        subtitle: "A beautiful beginning",
        image:
            "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85",
    },
    {
        name: "Birthdays",
        subtitle: "Make a wish, make a memory",
        image:
            "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=1000&q=85",
    },
    {
        name: "Anniversaries",
        subtitle: "A little more love every year",
        image:
            "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85",
    },
    {
        name: "Traditional Celebrations",
        subtitle: "Celebrate your roots",
        image:
            "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
    },
];

const vendors = [
    {
        name: "Wedding Decorators",
        description: "Beautiful setups for your special day",
        image:
            "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=800&q=85",
        emoji: "🌸",
    },
    {
        name: "Professional Caterers",
        description: "Flavours for every celebration",
        image:
            "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=85",
        emoji: "🍽️",
    },
    {
        name: "Event Photographers",
        description: "Moments worth keeping",
        image:
            "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=85",
        emoji: "📸",
    },
];

const services = [
    ["🍽️", "Catering"],
    ["🎂", "Cakes"],
    ["🌸", "Decoration"],
    ["📸", "Photography"],
    ["🎵", "Music & DJ"],
    ["💄", "Makeup"],
    ["🏛️", "Venues"],
    ["💐", "Florists"],
];

function Home() {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;

        const sectionId = location.hash.replace("#", "");

        const timer = window.setTimeout(() => {
            const section = document.getElementById(sectionId);

            if (section) {
                const navbarHeight = 90;

                const top =
                    section.getBoundingClientRect().top +
                    window.scrollY -
                    navbarHeight;

                window.scrollTo({
                    top,
                    behavior: "smooth",
                });
            }
        }, 150);

        return () => window.clearTimeout(timer);
    }, [location.hash, location.pathname]);

     
    return (
        <main className="overflow-hidden bg-[#FAF7F2] text-[#1B1B1B]">

            {/* HERO SECTION */}

            <section className="relative px-5 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">

                    <div className="relative z-10 lg:col-span-5">

                        <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[4px] text-[#9B687B]">
                            <span className="h-px w-8 bg-[#D8A7B1]" />
                            The art of celebration
                        </p>

                        <h1 className="font-serif text-5xl leading-[1.1] text-[#4B1D3F] sm:text-6xl md:text-7xl">
                            Moments that
                            <span className="block italic text-[#9B687B]">
                                become
                            </span>
                            memories.
                        </h1>

                        <p className="mt-7 max-w-md text-base leading-8 text-[#766B6D]">
                            From intimate gatherings to grand celebrations,
                            discover the people who bring your special
                            moments to life.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <Link
                                to="/events"
                                className="rounded-full bg-[#4B1D3F] px-8 py-4 text-sm font-medium text-[#E8D9C1] transition hover:-translate-y-1 hover:bg-[#35132C]"
                            >
                                Discover Vendors →
                            </Link>

                            <a
                                href="#occasions"
                                className="text-sm font-medium text-[#4B1D3F] underline decoration-[#D8A7B1] underline-offset-8"
                            >
                                Explore occasions
                            </a>
                        </div>

                    </div>

                    {/* HERO IMAGE COLLAGE */}

                    <div className="relative lg:col-span-7">
                        <div className="grid grid-cols-12 items-center gap-3 md:gap-5">

                            <div className="col-span-7 overflow-hidden rounded-t-[100px] rounded-b-2xl bg-[#D8A7B1]">
                                <img
                                    src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85"
                                    alt="Elegant wedding celebration"
                                    className="h-82.5 w-full object-cover md:h-115"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                />
                            </div>

                            <div className="col-span-5 space-y-4">
                                <div className="overflow-hidden rounded-2xl bg-[#E8D9C1]">
                                    <img
                                        src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=700&q=85"
                                        alt="Beautiful event tablescape"
                                        className="h-42.5 w-full object-cover md:h-57.5"
                                        onError={(e) => {
                                            e.currentTarget.style.display = "none";
                                        }}
                                    />
                                </div>

                                <div className="overflow-hidden rounded-2xl bg-[#D8A7B1]">
                                    <img
                                        src="https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=700&q=85"
                                        alt="Birthday celebration"
                                        className="h-37.5 w-full object-cover md:h-50"
                                        onError={(e) => {
                                            e.currentTarget.style.display = "none";
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-6 left-5 rounded-full border border-[#D8A7B1] bg-[#E8D9C1] px-5 py-3 text-xs tracking-wide text-[#4B1D3F] shadow-lg md:left-10">
                            ✨ Every detail matters
                        </div>

                        <div className="absolute -right-2 top-8 hidden h-20 w-20 items-center justify-center rounded-full bg-[#D8A7B1] text-center font-serif text-sm italic text-[#4B1D3F] md:flex">
                            Made
                            <br />
                            with love
                        </div>
                    </div>
                </div>
            </section>

            {/* BRAND STRIP */}

            <div className="border-y border-[#D8A7B1]/50 bg-[#E8D9C1]/50 py-5">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 text-[11px] uppercase tracking-[3px] text-[#80636F] md:justify-between md:px-8">
                    <span>Weddings</span>
                    <span>✦</span>
                    <span>Birthdays</span>
                    <span>✦</span>
                    <span>Anniversaries</span>
                    <span>✦</span>
                    <span>Every celebration</span>
                </div>
            </div>

            {/* OCCASIONS */}

            <section
                id="occasions"
                className="scroll-mt-[90px] px-5 py-20 md:px-8 md:py-28"
            >
                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <p className="mb-4 text-xs uppercase tracking-[4px] text-[#9B687B]">
                                Moments worth celebrating
                            </p>

                            <h2 className="font-serif text-4xl text-[#4B1D3F] md:text-6xl">
                                Find your
                                <span className="italic"> occasion.</span>
                            </h2>
                        </div>

                        <p className="max-w-md text-sm leading-7 text-[#80636F]">
                            Every celebration has its own charm.
                            Discover the right professionals to bring
                            your vision to life.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        {occasions.map((occasion, index) => (
                            <Link
                                to="/events"
                                key={occasion.name}
                                className="group relative h-85 overflow-hidden rounded-3xl bg-[#E8D9C1] md:h-105"
                            >
                                <img
                                    src={occasion.image}
                                    alt={occasion.name}
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-[#1B1B1B]/80 via-[#1B1B1B]/10 to-transparent" />

                                <span className="absolute right-6 top-6 font-serif text-xl italic text-white/80">
                                    0{index + 1}
                                </span>

                                <div className="absolute bottom-0 left-0 w-full p-7 md:p-9">
                                    <p className="mb-3 text-xs uppercase tracking-[2px] text-[#E8D9C1]">
                                        {occasion.subtitle}
                                    </p>

                                    <h3 className="font-serif text-3xl text-white md:text-4xl">
                                        {occasion.name}
                                    </h3>

                                    <div className="mt-5 flex items-center justify-between border-t border-white/30 pt-4">
                                        <span className="text-sm text-white">
                                            Discover vendors
                                        </span>

                                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white transition group-hover:bg-white group-hover:text-[#4B1D3F]">
                                            →
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}

                    </div>
                </div>
            </section>

            {/* VENDOR SHOWCASE */}

            <section
                id="vendors"
                className="scroll-mt-[90px] bg-[#4B1D3F] px-5 py-20 text-[#E8D9C1] md:px-8 md:py-28"
            >
                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <p className="mb-4 text-xs uppercase tracking-[4px] text-[#D8A7B1]">
                                Meet your event experts
                            </p>

                            <h2 className="font-serif text-4xl md:text-5xl">
                                The right people.
                                <br />
                                <span className="italic text-[#D8A7B1]">
                                    The perfect moments.
                                </span>
                            </h2>
                        </div>

                        <Link
                            to="/events"
                            className="inline-flex items-center gap-3 text-sm text-[#E8D9C1] transition hover:text-white"
                        >
                            View all vendors →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {vendors.map((vendor) => (
                            <Link
                                to="/events"
                                key={vendor.name}
                                className="group"
                            >
                                <div className="relative mb-5 overflow-hidden rounded-2xl bg-[#D8A7B1]">
                                    <img
                                        src={vendor.image}
                                        alt={vendor.name}
                                        onError={(e) => {
                                            e.currentTarget.style.display = "none";
                                        }}
                                        className="h-70 w-full object-cover transition duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8D9C1] text-2xl text-[#4B1D3F]">
                                        {vendor.emoji}
                                    </div>
                                </div>

                                <h3 className="font-serif text-2xl">
                                    {vendor.name}
                                </h3>

                                <p className="mt-2 text-sm text-[#D8A7B1]">
                                    {vendor.description}
                                </p>

                                <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[2px] text-[#E8D9C1]">
                                    Discover →
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* SERVICES */}

            <section
                id="services"
                className="scroll-mt-[90px] px-5 py-20 md:px-8 md:py-24"
            >
                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 text-center">
                        <p className="mb-4 text-xs uppercase tracking-[4px] text-[#9B687B]">
                            All the little details
                        </p>

                        <h2 className="font-serif text-4xl text-[#4B1D3F] md:text-5xl">
                            Everything comes together.
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#766B6D]">
                            Find the services that make your celebration
                            feel completely yours.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

                        {services.map(([icon, name], index) => (
                            <Link
                                to="/events"
                                key={name}
                                className="group relative overflow-hidden rounded-2xl border border-[#E8D9C1] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D8A7B1] hover:shadow-lg"
                            >
                                <span className="absolute right-5 top-5 font-serif text-sm italic text-[#D8A7B1]">
                                    0{index + 1}
                                </span>

                                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8D9C1] text-2xl transition group-hover:bg-[#D8A7B1]">
                                    {icon}
                                </div>

                                <h3 className="font-serif text-xl text-[#4B1D3F]">
                                    {name}
                                </h3>

                                <div className="mt-5 flex items-center justify-between border-t border-[#E8D9C1] pt-4">
                                    <span className="text-xs text-[#80636F]">
                                        Explore service
                                    </span>

                                    <span className="text-lg text-[#9B687B] transition group-hover:translate-x-1">
                                        →
                                    </span>
                                </div>
                            </Link>
                        ))}

                    </div>
                </div>
            </section>

            {/* INSPIRATION */}

            <section
                id="inspiration"
                className="scroll-mt-[90px] bg-[#E8D9C1]/50 px-5 py-20 md:px-8 md:py-24"
            >
                <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

                    <div className="relative">
                        <div className="overflow-hidden rounded-t-[180px] rounded-b-2xl bg-[#D8A7B1]">
                            <img
                                src="https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1000&q=85"
                                alt="Elegant event styling inspiration"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                                className="h-105 w-full object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-5 -right-3 rounded-full bg-[#4B1D3F] px-6 py-5 font-serif italic text-[#E8D9C1] shadow-xl">
                            Find your style
                        </div>
                    </div>

                    <div>
                        <p className="mb-5 text-xs uppercase tracking-[4px] text-[#9B687B]">
                            A little inspiration
                        </p>

                        <h2 className="font-serif text-4xl leading-tight text-[#4B1D3F] md:text-5xl">
                            Your celebration
                            <br />
                            <span className="italic">
                                should feel like you.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-lg text-sm leading-8 text-[#766B6D]">
                            Explore beautiful ideas, discover new styles,
                            and find the details that make your event
                            uniquely yours. Your vision deserves a
                            celebration that tells your story.
                        </p>

                        <Link
                            to="/events"
                            className="mt-8 inline-flex items-center gap-3 border-b border-[#4B1D3F] pb-2 text-sm font-medium text-[#4B1D3F]"
                        >
                            Explore inspiration →
                        </Link>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}

            <section className="px-5 py-20 md:px-8 md:py-24">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-14 text-center">
                        <p className="mb-4 text-xs uppercase tracking-[4px] text-[#9B687B]">
                            Your journey
                        </p>

                        <h2 className="font-serif text-4xl text-[#4B1D3F] md:text-5xl">
                            Simple. Thoughtful. Beautiful.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {[
                            {
                                number: "01",
                                title: "Choose your occasion",
                                text: "Tell us what you are celebrating and start exploring.",
                            },
                            {
                                number: "02",
                                title: "Discover your vendors",
                                text: "Find event professionals and choose the services you need.",
                            },
                            {
                                number: "03",
                                title: "Make it memorable",
                                text: "Bring your plans together and enjoy your special day.",
                            },
                        ].map((step) => (
                            <div
                                key={step.number}
                                className="border-t border-[#D8A7B1] pt-6"
                            >
                                <p className="mb-8 font-serif text-4xl italic text-[#9B687B]">
                                    {step.number}
                                </p>

                                <h3 className="mb-4 font-serif text-2xl text-[#4B1D3F]">
                                    {step.title}
                                </h3>

                                <p className="max-w-sm text-sm leading-7 text-[#766B6D]">
                                    {step.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION */}

            <section className="px-5 pb-20 md:px-8 md:pb-28">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#D8A7B1] px-7 py-16 text-center md:px-16 md:py-20">

                    <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#4B1D3F]/15" />

                    <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-[#4B1D3F]/15" />

                    <div className="relative">
                        <p className="mb-5 text-xs uppercase tracking-[4px] text-[#4B1D3F]/70">
                            Your story begins here
                        </p>

                        <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-[#4B1D3F] md:text-6xl">
                            Let's make something
                            <span className="block italic">
                                beautiful together.
                            </span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#4B1D3F]/75">
                            Start planning your next celebration with
                            Parvya and discover the people who can
                            make it unforgettable.
                        </p>

                        <Link
                            to="/signup"
                            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#4B1D3F] px-8 py-4 text-sm font-medium text-[#E8D9C1] transition hover:-translate-y-1 hover:bg-[#35132C]"
                        >
                            Begin Your Celebration →
                        </Link>
                    </div>
                </div>
            </section>

            {/* FOOTER */}

            <footer className="bg-[#1B1B1B] px-5 py-14 text-[#E8D9C1] md:px-8">

                <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">

                    <div>
                        <div className="mb-5">
                            <Logo footer />
                        </div>

                        <p className="max-w-xs text-sm leading-7 text-[#E8D9C1]/60">
                            Bringing people, places and beautiful
                            celebrations together.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-semibold text-white">
                            Explore
                        </h3>

                        <div className="flex flex-col gap-4 text-sm text-[#E8D9C1]/60">
                            <a href="#occasions" className="hover:text-[#D8A7B1]">
                                Occasions
                            </a>

                            <a href="#vendors" className="hover:text-[#D8A7B1]">
                                Find Vendors
                            </a>

                            <a href="#services" className="hover:text-[#D8A7B1]">
                                Services
                            </a>

                            <a href="#inspiration" className="hover:text-[#D8A7B1]">
                                Inspiration
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-semibold text-white">
                            For Vendors
                        </h3>

                        <div className="flex flex-col gap-4 text-sm text-[#E8D9C1]/60">
                            <Link to="/signup" className="hover:text-[#D8A7B1]">
                                Join Parvya
                            </Link>

                            <Link to="/login" className="hover:text-[#D8A7B1]">
                                Vendor Login
                            </Link>

                            <Link to="/events" className="hover:text-[#D8A7B1]">
                                Discover Services
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-semibold text-white">
                            Get In Touch
                        </h3>

                        <p className="text-sm leading-7 text-[#E8D9C1]/60">
                            Have a celebration in mind?
                            <br />
                            We would love to be a part of it.
                        </p>

                        <Link
                            to="/signup"
                            className="mt-5 inline-flex items-center gap-2 text-sm text-[#D8A7B1]"
                        >
                            Get started →
                        </Link>
                    </div>
                </div>

                <div className="mx-auto mt-12 max-w-7xl border-t border-[#E8D9C1]/10 pt-7 text-center">
                    <p className="text-xs text-[#E8D9C1]/40">
                        © 2026 Parvya. All Rights Reserved.
                    </p>
                </div>
            </footer>
        </main>
    );
}

export default Home;

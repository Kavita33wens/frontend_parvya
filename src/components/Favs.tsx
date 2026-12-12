
import { useEffect, useState } from "react";
import { getWishlistEmail } from "./wishlistUser";
const API_URL = import.meta.env.VITE_API_URL;
const API = `${API_URL}/favs`;

type Vendor = {
    emailid: string;
    name?: string;
    business?: string;
    city?: string;
    area?: string;
    address?: string;
    contact?: string;
    website?: string;
    insta?: string;
    selcate?: string[];
    categories?: string[];
    services?: string[];
    servicesOffered?: string[];
    status?: string;
    starsum?: number;
    count?: number;
};

export default function Favs() {
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [selectedStars, setSelectedStars] = useState<Record<string, number>>({});

    async function loadFavs() {
        setLoading(true);
        setMessage("");

        try {
            const citizenEmail =
                localStorage.getItem("UserEmail") ||
                localStorage.getItem("eventMapEmail") ||
                getWishlistEmail();

            if (!citizenEmail) {
                setMessage("Please login to view your favourites.");
                setVendors([]);
                return;
            }

            const response = await fetch(
                `${API}/${encodeURIComponent(citizenEmail)}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Could not load wishlist.");
            }

            setVendors(data.vendors || []);
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Could not load wishlist."
            );
        } finally {
            setLoading(false);
        }
    }

    async function removeFav(vendorEmail: string) {
        try {
            const citizenEmail =
                localStorage.getItem("UserEmail") ||
                localStorage.getItem("eventMapEmail") ||
                getWishlistEmail();

            const response = await fetch(`${API}/remove`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    citizenEmail,
                    vendorEmail
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Could not remove vendor.");
            }

            setVendors((prev) =>
                prev.filter(
                    (vendor) =>
                        vendor.emailid.toLowerCase() !==
                        vendorEmail.toLowerCase()
                )
            );
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Could not remove vendor."
            );
        }
    }

    async function rateVendor(vendorEmail: string) {
        const stars = selectedStars[vendorEmail];

        if (!stars) {
            alert("Please select stars first!");
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/vendor/rate`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        vendorEmail,
                        stars
                    })
                }
            );

            const data = await response.json();

            if (data.status) {
                setVendors((prev) =>
                    prev.map((vendor) =>
                        vendor.emailid === vendorEmail
                            ? {
                                ...vendor,
                                starsum: data.starsum,
                                count: data.count
                            }
                            : vendor
                    )
                );

                setSelectedStars((prev) => ({
                    ...prev,
                    [vendorEmail]: 0
                }));

                alert("Thank you for rating!");
            } else {
                alert(data.msg);
            }
        } catch {
            alert("Rating submission failed!");
        }
    }

    useEffect(() => {
        loadFavs();
    }, []);

    return (
        <main className="bg-[#FAF7F2] text-[#4B1D2A]">

            <div className="mx-auto max-w-7xl">

                {/* WISHLIST HEADER */}
                <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#7B2635] via-[#632332] to-[#4B1D2A] p-7 md:p-10 text-white shadow-lg">

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[1.5px] text-[#F1D9D6]">
                                <span className="text-lg">♡</span>
                                Favorite Vendors
                            </div>

                            <h1 className="mt-5 text-3xl md:text-4xl font-serif font-bold">
                                My Saved Wishlist
                            </h1>

                            <p className="mt-3 max-w-xl text-sm md:text-base leading-relaxed text-white/75">
                                Your favourite vendors, saved for your
                                upcoming celebrations.
                            </p>
                        </div>

                        <div className="min-w-[130px] rounded-2xl border border-white/20 bg-white/10 px-6 py-5 text-center backdrop-blur-sm">
                            <p className="text-3xl font-bold">
                                {vendors.length}
                            </p>

                            <p className="mt-2 text-[10px] uppercase tracking-[1.5px] text-[#E8D8C8]">
                                Saved Vendors
                            </p>
                        </div>
                    </div>

                    {/* DECORATIVE CIRCLES */}
                    <div className="absolute -right-16 -bottom-24 h-64 w-64 rounded-full border-[35px] border-white/[0.05]" />

                    <div className="absolute right-24 -top-16 h-40 w-40 rounded-full border border-white/[0.08]" />
                </div>

                {/* CONTENT */}
                <div className="mt-7">

                    {loading ? (
                        <div className="rounded-[28px] border border-[#E8D8C8] bg-[#FFFCF8] p-12 text-center">
                            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#E8D8C8] border-t-[#7B2635]" />

                            <p className="mt-5 text-sm text-[#9A8588]">
                                Loading your favourite vendors...
                            </p>
                        </div>
                    ) : message && vendors.length === 0 ? (
                        <div className="rounded-[28px] border border-[#E8D8C8] bg-[#FFFCF8] p-10 md:p-14 text-center">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F1E4E0] text-3xl text-[#7B2635]">
                                ♡
                            </div>

                            <h2 className="mt-5 text-xl md:text-2xl font-serif font-bold text-[#4B1D2A]">
                                Unable to Load Wishlist
                            </h2>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#9A8588]">
                                {message}
                            </p>

                            <button
                                type="button"
                                onClick={loadFavs}
                                className="mt-6 rounded-full bg-[#7B2635] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4B1D2A]"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : vendors.length === 0 ? (
                        /* EMPTY WISHLIST */
                        <div className="rounded-[28px] border border-dashed border-[#D8B7B0] bg-[#FFFCF8] px-6 py-14 md:py-20 text-center">

                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[26px] bg-[#F1E4E0] text-5xl text-[#7B2635]">
                                ♡
                            </div>

                            <h2 className="mt-6 text-2xl md:text-3xl font-serif font-bold text-[#4B1D2A]">
                                Your Wishlist is Empty
                            </h2>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#9A8588]">
                                You haven't saved any vendors yet.
                                Head over to Discover Vendors and tap
                                the heart icon to bookmark your favourites.
                            </p>

                            <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F1E4E0] px-5 py-3 text-sm font-medium text-[#7B2635]">
                                <span className="text-lg">✦</span>
                                Your favourites will appear here
                            </div>
                        </div>
                    ) : (
                        /* VENDOR CARDS */
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                            {vendors.map((vendor) => {
                                const services = [
                                    ...(vendor.categories || []),
                                    ...(vendor.services || []),
                                    ...(vendor.servicesOffered || []),
                                    ...(vendor.selcate || [])
                                ]
                                    .flatMap((item) => item.split(","))
                                    .map((item) => item.trim())
                                    .filter(Boolean);

                                const averageRating =
                                    vendor.count && vendor.count > 0
                                        ? (
                                            (vendor.starsum || 0) /
                                            vendor.count
                                        ).toFixed(1)
                                        : "New";

                                return (
                                    <article
                                        key={vendor.emailid}
                                        className="group flex flex-col rounded-[24px] border border-[#E8D8C8] bg-[#FFFCF8] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C99BA2] hover:shadow-xl"
                                    >

                                        {/* CARD TOP */}
                                        <div className="flex items-start justify-between gap-4">

                                            <div className="flex min-w-0 items-start gap-4">

                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F1E4E0] text-2xl font-serif font-bold text-[#7B2635]">
                                                    {(vendor.business || vendor.name || "V")
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#9B4A59]">
                                                        Saved Vendor
                                                    </p>

                                                    <h2 className="mt-1 break-words text-lg font-serif font-bold text-[#4B1D2A]">
                                                        {vendor.business ||
                                                            vendor.name ||
                                                            "Event Vendor"}
                                                    </h2>

                                                    {vendor.name &&
                                                        vendor.business && (
                                                            <p className="mt-1 text-xs text-[#9A8588]">
                                                                Contact: {vendor.name}
                                                            </p>
                                                        )}
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => removeFav(vendor.emailid)}
                                                title="Remove from wishlist"
                                                aria-label="Remove from wishlist"
                                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8D8C8] bg-[#F1E4E0] text-xl text-[#7B2635] transition hover:border-[#7B2635] hover:bg-[#7B2635] hover:text-white"
                                            >
                                                ♥
                                            </button>
                                        </div>

                                        {/* RATING SUMMARY */}
                                        <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#F7EEE9] px-4 py-3">
                                            <span className="text-lg text-[#9B4A59]">
                                                ★
                                            </span>

                                            <span className="text-sm font-bold text-[#4B1D2A]">
                                                {averageRating}
                                            </span>

                                            <span className="text-xs text-[#9A8588]">
                                                {vendor.count
                                                    ? `(${vendor.count} ratings)`
                                                    : "No ratings yet"}
                                            </span>
                                        </div>

                                        {/* VENDOR DETAILS */}
                                        <div className="mt-5 space-y-3 text-sm text-[#805D65]">

                                            {(vendor.city || vendor.area || vendor.address) && (
                                                <p className="flex gap-3">
                                                    <span className="w-5 shrink-0 text-[#9B4A59]">
                                                        ⌖
                                                    </span>

                                                    <span>
                                                        {[vendor.area, vendor.city, vendor.address]
                                                            .filter(Boolean)
                                                            .join(", ")}
                                                    </span>
                                                </p>
                                            )}

                                            {vendor.contact && (
                                                <p className="flex gap-3">
                                                    <span className="w-5 shrink-0 text-[#9B4A59]">
                                                        ☎
                                                    </span>

                                                    <span>
                                                        {vendor.contact}
                                                    </span>
                                                </p>
                                            )}

                                            <p className="flex gap-3 break-all">
                                                <span className="w-5 shrink-0 text-[#9B4A59]">
                                                    ✉
                                                </span>

                                                <span>
                                                    {vendor.emailid}
                                                </span>
                                            </p>
                                        </div>

                                        {/* SERVICES */}
                                        {services.length > 0 && (
                                            <div className="mt-5">
                                                <p className="mb-3 text-xs font-semibold uppercase tracking-[1.5px] text-[#4B1D2A]">
                                                    Services Offered
                                                </p>

                                                <div className="flex flex-wrap gap-2">
                                                    {[...new Set(services)].map(
                                                        (service) => (
                                                            <span
                                                                key={service}
                                                                className="rounded-full border border-[#E8D8C8] bg-[#FAF7F2] px-3 py-1.5 text-xs text-[#805D65]"
                                                            >
                                                                {service}
                                                            </span>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {/* RATE VENDOR */}
                                        <div className="mt-6 border-t border-[#E8D8C8] pt-5">

                                            <p className="text-sm font-semibold text-[#4B1D2A]">
                                                Rate this Vendor
                                            </p>

                                            <div className="mt-3 flex items-center gap-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        onClick={() =>
                                                            setSelectedStars((prev) => ({
                                                                ...prev,
                                                                [vendor.emailid]: star
                                                            }))
                                                        }
                                                        aria-label={`Rate ${star} stars`}
                                                        className={`text-3xl transition-transform hover:scale-110 ${star <=
                                                                (selectedStars[vendor.emailid] || 0)
                                                                ? "text-[#9B4A59]"
                                                                : "text-[#D8B7B0]"
                                                            }`}
                                                    >
                                                        ★
                                                    </button>
                                                ))}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => rateVendor(vendor.emailid)}
                                                className="mt-4 w-full rounded-full bg-[#7B2635] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4B1D2A] hover:shadow-md"
                                            >
                                                Submit Rating
                                            </button>
                                        </div>

                                        {/* WEBSITE */}
                                        {vendor.website && (
                                            <a
                                                href={
                                                    vendor.website.startsWith("http")
                                                        ? vendor.website
                                                        : `https://${vendor.website}`
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-[#D8B7B0] px-5 py-3 text-sm font-semibold text-[#7B2635] transition hover:bg-[#F1E4E0]"
                                            >
                                                Visit Website
                                                <span>↗</span>
                                            </a>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* FOOTER NOTE */}
                {!loading && vendors.length > 0 && (
                    <div className="mt-8 rounded-[22px] border border-[#E8D8C8] bg-[#F1E4E0] p-5 md:p-6">
                        <p className="font-serif font-bold text-[#4B1D2A]">
                            Your Celebration, Your Collection
                        </p>

                        <p className="mt-2 text-sm leading-relaxed text-[#805D65]">
                            Keep your favourite vendors saved here while
                            you plan your special moments with Parvya.
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}

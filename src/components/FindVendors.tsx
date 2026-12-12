
import { useEffect, useState, type FormEvent } from "react";

type EventItem = {
    eventName: string;
};

type Vendor = {
    _id?: string;
    name?: string;
    dname?: string;
    businessName?: string;
    vendorName?: string;
    email?: string;
    emailid?: string;
    contact?: string;
    contactNumber?: string;
    phone?: string;
    city?: string;
    address?: string;
    fullAddress?: string;

    // Actual uploaded image URL fields
    shoppicurl?: string;
    certpicurl?: string;
    image?: string;
    imageUrl?: string;
    picurl?: string;
    shoppic?: string;

    categories?: (string | { name?: string; category?: string })[];
    services?: (string | { name?: string; serviceName?: string })[];
    servicesOffered?: (string | { name?: string; serviceName?: string })[];

    starsum?: number;
    count?: number;
};

const API_URL = import.meta.env.VITE_API_URL;

const API = `${API_URL}/find-vendors`;
const FAVS_API = `${API_URL}/favs`;

export default function FindVendors() {

    // Logged-in citizen email
    const citizenEmail = (
        localStorage.getItem("UserEmail") ||
        localStorage.getItem("eventMapEmail") ||
        ""
    ).trim().toLowerCase();

    const [cities, setCities] = useState<string[]>([]);
    const [events, setEvents] = useState<EventItem[]>([]);
    const [services, setServices] = useState<string[]>([]);

    const [city, setCity] = useState("");
    const [event, setEvent] = useState("");
    const [service, setService] = useState("");

    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [wishlistEmails, setWishlistEmails] = useState<string[]>([]);
    const [wishlistMessage, setWishlistMessage] = useState("");
    const [wishlistLoading, setWishlistLoading] = useState(false);

    // LOAD CITIES AND EVENTS
    useEffect(() => {
        let cancelled = false;

        async function loadOptions() {
            try {
                const [cityRes, eventRes] = await Promise.all([
                    fetch(`${API}/cities`),
                    fetch(`${API}/events`)
                ]);

                if (!cityRes.ok || !eventRes.ok) {
                    throw new Error("Unable to load search options.");
                }

                const [cityData, eventData]: [string[], EventItem[]] =
                    await Promise.all([
                        cityRes.json(),
                        eventRes.json()
                    ]);

                if (!cancelled) {
                    setCities(cityData);
                    setEvents(eventData);
                }

            } catch (err) {
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Loading failed."
                    );
                }
            }
        }

        loadOptions();

        return () => {
            cancelled = true;
        };
    }, []);

    // LOAD SERVICES WHEN EVENT CHANGES
    useEffect(() => {
        let cancelled = false;

        setService("");
        setServices([]);

        if (!event) return;

        async function loadServices() {
            try {
                const response = await fetch(
                    `${API}/services?event=${encodeURIComponent(event)}`
                );

                if (!response.ok) {
                    throw new Error("Unable to load services.");
                }

                const data: string[] = await response.json();

                if (!cancelled) {
                    setServices(data);
                }

            } catch (err) {
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Loading failed."
                    );
                }
            }
        }

        loadServices();

        return () => {
            cancelled = true;
        };
    }, [event]);

    // LOAD LOGGED-IN CITIZEN'S FAVOURITES
    useEffect(() => {
        let cancelled = false;

        async function loadWishlist() {

            if (!citizenEmail) {
                setWishlistEmails([]);
                return;
            }

            try {
                setWishlistLoading(true);

                const response = await fetch(
                    `${FAVS_API}/${encodeURIComponent(citizenEmail)}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Could not load favourites."
                    );
                }

                if (!cancelled) {
                    const savedEmails = (data.vendors || []).map(
                        (vendor: any) =>
                            String(vendor.emailid || "")
                                .trim()
                                .toLowerCase()
                    );

                    setWishlistEmails(savedEmails);
                }

            } catch (err) {
                console.error("Wishlist loading error:", err);
            } finally {
                if (!cancelled) {
                    setWishlistLoading(false);
                }
            }
        }

        loadWishlist();

        return () => {
            cancelled = true;
        };
    }, [citizenEmail]);

    // SEARCH VENDORS
    async function handleSearch(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setError("");
        setWishlistMessage("");
        setSearched(true);
        setVendors([]);

        if (!city || !event || !service) {
            setError("Please select city, event and service.");
            return;
        }

        try {
            setLoading(true);

            const params = new URLSearchParams({
                city,
                event,
                service
            });

            const response = await fetch(
                `${API}/search?${params.toString()}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Vendor search failed."
                );
            }

            if (!Array.isArray(data)) {
                throw new Error("Invalid vendor search response.");
            }

            setVendors(data);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Search failed."
            );
        } finally {
            setLoading(false);
        }
    }

    // ADD / REMOVE FAVOURITE FOR LOGGED-IN CITIZEN
    async function toggleWishlist(vendor: Vendor) {

        if (!citizenEmail) {
            setWishlistMessage(
                "Please login again to save favourites."
            );
            return;
        }

        const vendorEmail = String(
            vendor.emailid || vendor.email || ""
        ).trim().toLowerCase();

        if (!vendorEmail) {
            setWishlistMessage("Vendor email is missing.");
            return;
        }

        const isSaved = wishlistEmails.includes(vendorEmail);

        try {
            setWishlistMessage("");

            const response = await fetch(
                `${FAVS_API}/${isSaved ? "remove" : "add"}`,
                {
                    method: isSaved ? "DELETE" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        citizenEmail,
                        vendorEmail
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Wishlist update failed."
                );
            }

            setWishlistEmails((prev) =>
                isSaved
                    ? prev.filter((email) => email !== vendorEmail)
                    : [...prev, vendorEmail]
            );

            setWishlistMessage(
                isSaved
                    ? "Removed from favourites."
                    : "Added to favourites."
            );

        } catch (err) {
            setWishlistMessage(
                err instanceof Error
                    ? err.message
                    : "Wishlist update failed."
            );
        }
    }

    const selectClass =
        "mt-2 w-full rounded-xl border border-[#E8D8C8] bg-[#FFFCF8] px-3.5 py-3 text-xs text-[#4B1D2A] outline-none transition focus:border-[#9B4A59] focus:ring-2 focus:ring-[#D8B7B0]/40 disabled:cursor-not-allowed disabled:bg-[#F6F0EB]";

    return (
        <div className="min-w-0">

            <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[310px_minmax(0,1fr)]">

                {/* SEARCH FILTERS */}
                <aside className="rounded-[24px] border border-[#E8D8C8] bg-[#FFFCF8] p-5 shadow-[0_8px_28px_rgba(75,29,42,0.045)] sm:p-6">

                    <div className="mb-5">
                        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9B4A59]">
                            Let's get started
                        </p>

                        <h2 className="mt-2 font-serif text-xl font-semibold text-[#4B1D2A]">
                            Find Vendors
                        </h2>

                        <p className="mt-2 text-xs leading-6 text-[#9A8588]">
                            Tell us about your celebration and discover matching vendors.
                        </p>
                    </div>

                    <form onSubmit={handleSearch} className="space-y-4">

                        <div>
                            <label htmlFor="city" className="text-[11px] font-semibold text-[#5C3A43]">
                                Select City
                            </label>

                            <select
                                id="city"
                                className={selectClass}
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                            >
                                <option value="">Choose city</option>

                                {cities.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="event" className="text-[11px] font-semibold text-[#5C3A43]">
                                Select Event
                            </label>

                            <select
                                id="event"
                                className={selectClass}
                                value={event}
                                onChange={(e) => setEvent(e.target.value)}
                            >
                                <option value="">Choose event</option>

                                {events.map((item) => (
                                    <option key={item.eventName} value={item.eventName}>
                                        {item.eventName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="service" className="text-[11px] font-semibold text-[#5C3A43]">
                                Select Service
                            </label>

                            <select
                                id="service"
                                className={selectClass}
                                value={service}
                                onChange={(e) => setService(e.target.value)}
                                disabled={!event}
                            >
                                <option value="">Choose service</option>

                                {services.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4B1D2A] px-5 py-3 text-xs font-semibold text-[#FFFCF8] shadow-sm transition hover:bg-[#6A293B] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Searching..." : "Search Vendors"}
                            <span>→</span>
                        </button>
                    </form>

                    <div className="mt-5 rounded-2xl border border-[#EAD9D5] bg-[#F8EFEC] p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#7B2635]">
                            A little planning goes a long way
                        </p>

                        <p className="mt-1.5 text-[11px] leading-5 text-[#805D65]">
                            Choose your event first to see the services available for it.
                        </p>
                    </div>
                </aside>

                {/* SEARCH RESULTS */}
                <section className="min-w-0 rounded-[24px] border border-[#E8D8C8] bg-[#FFFCF8] p-5 shadow-[0_8px_28px_rgba(75,29,42,0.045)] sm:p-6">

                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F0E5DD] pb-5">

                        <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9B4A59]">
                                Search results
                            </p>

                            <h2 className="mt-2 font-serif text-xl font-semibold text-[#4B1D2A] sm:text-2xl">
                                Available Vendors
                            </h2>

                            {(event || city) && (
                                <p className="mt-1.5 text-[11px] text-[#9A8588]">
                                    {[event, service, city].filter(Boolean).join(" · ")}
                                </p>
                            )}
                        </div>

                        <span className="rounded-full border border-[#E8D8C8] bg-[#F8EFEC] px-3 py-1.5 text-[10px] font-semibold text-[#7B2635]">
                            {searched
                                ? `${vendors.length} ${vendors.length === 1 ? "vendor" : "vendors"}`
                                : "Discover"}
                        </span>
                    </div>

                    {error && (
                        <p role="alert" className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
                            {error}
                        </p>
                    )}

                    {wishlistMessage && (
                        <p aria-live="polite" className="mt-3 text-xs font-medium text-[#7B2635]">
                            {wishlistMessage}
                        </p>
                    )}

                    {loading ? (
                        <div className="mt-5 flex min-h-[280px] items-center justify-center rounded-2xl border border-dashed border-[#E8D8C8] bg-[#FCF8F5]">
                            <div className="text-center">
                                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#E8D8C8] border-t-[#7B2635]" />
                                <p className="mt-4 text-xs text-[#805D65]">
                                    Finding matching vendors...
                                </p>
                            </div>
                        </div>
                    ) : vendors.length > 0 ? (

                        <div className="mt-5 space-y-4">

                            {vendors.map((vendor, index) => {

                                const name =
                                    vendor.businessName ||
                                    vendor.vendorName ||
                                    vendor.dname ||
                                    vendor.name ||
                                    "Vendor";

                                // Actual uploaded shop image URL
                                const image =
                                    vendor.shoppicurl ||
                                    vendor.imageUrl ||
                                    vendor.image ||
                                    vendor.picurl ||
                                    (typeof vendor.shoppic === "string"
                                        ? vendor.shoppic
                                        : "");

                                const email = vendor.emailid || vendor.email;

                                const phone =
                                    vendor.contactNumber ||
                                    vendor.contact ||
                                    vendor.phone;

                                const address =
                                    vendor.fullAddress ||
                                    vendor.address;

                                const average =
                                    vendor.count && vendor.count > 0
                                        ? (vendor.starsum || 0) / vendor.count
                                        : 0;

                                const vendorEmail = String(
                                    vendor.emailid || vendor.email || ""
                                ).trim().toLowerCase();

                                const saved = wishlistEmails.includes(vendorEmail);

                                const roundedRating = Math.max(
                                    0,
                                    Math.min(5, Math.round(average))
                                );

                                return (
                                    <article
                                        key={vendor._id || `${name}-${index}`}
                                        className="overflow-hidden rounded-[20px] border border-[#EADFD8] bg-white transition hover:border-[#C99AA0] hover:shadow-[0_10px_28px_rgba(75,29,42,0.07)]"
                                    >
                                        <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)]">

                                            {/* VENDOR SHOP IMAGE */}
                                            <div className="relative min-h-[180px] overflow-hidden bg-[#F4EAE6] sm:min-h-[220px]">

                                                {image ? (
                                                    <img
                                                        src={image}
                                                        alt={`${name} shop`}
                                                        loading="lazy"
                                                        className="absolute inset-0 h-full min-h-[180px] w-full object-cover transition duration-500 hover:scale-105 sm:min-h-[220px]"
                                                        onError={(e) => {
                                                            e.currentTarget.style.display = "none";
                                                        }}
                                                    />
                                                ) : null}

                                                {!image && (
                                                    <div className="flex min-h-[180px] h-full items-center justify-center bg-gradient-to-br from-[#F4EAE6] to-[#E8D8C8] sm:min-h-[220px]">
                                                        <span className="font-serif text-5xl text-[#9B687B]">
                                                            P
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* VENDOR DETAILS */}
                                            <div className="min-w-0 p-4 sm:p-5">

                                                <div className="flex items-start justify-between gap-3">

                                                    <div className="min-w-0">
                                                        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9B4A59]">
                                                            Parvya vendor
                                                        </p>

                                                        <h3 className="mt-1 break-words font-serif text-lg font-semibold text-[#4B1D2A]">
                                                            {name}
                                                        </h3>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => toggleWishlist(vendor)}
                                                        disabled={wishlistLoading || !vendorEmail}
                                                        title={saved ? "Remove from favourites" : "Add to favourites"}
                                                        aria-label={saved ? "Remove from favourites" : "Add to favourites"}
                                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xl transition disabled:opacity-50 ${saved
                                                                ? "border-[#9B4A59] bg-[#7B2635] text-white"
                                                                : "border-[#E8D8C8] bg-[#FCF8F5] text-[#7B2635] hover:bg-[#F1E4E0]"
                                                            }`}
                                                    >
                                                        {saved ? "♥" : "♡"}
                                                    </button>
                                                </div>

                                                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                                                    <Detail label="Email ID" value={email} />

                                                    <Detail label="Contact Number" value={phone} />

                                                    <Detail label="City" value={vendor.city || city} />

                                                    <Detail label="Full Address" value={address} />

                                                </div>

                                                <div className="mt-4 flex flex-wrap items-center gap-2">

                                                    <span className="text-sm tracking-[2px] text-[#B88742]">
                                                        {"★".repeat(roundedRating)}
                                                        {"☆".repeat(5 - roundedRating)}
                                                    </span>

                                                    <span className="text-[11px] text-[#805D65]">
                                                        {average.toFixed(1)} · {vendor.count || 0} ratings
                                                    </span>
                                                </div>

                                                <div className="mt-4 border-t border-[#F0E5DD] pt-3">
                                                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9A8588]">
                                                        Selected service
                                                    </p>

                                                    <span className="mt-2 inline-flex rounded-full bg-[#F8EFEC] px-3 py-1.5 text-[10px] font-semibold text-[#7B2635]">
                                                        {service}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                    ) : (

                        <div className="mt-5 flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#E8D8C8] bg-[#FCF8F5] px-5 py-10 text-center">

                            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E8D8C8] bg-[#F1E4E0] font-serif text-2xl text-[#7B2635]">
                                P
                            </div>

                            <h3 className="mt-4 font-serif text-lg font-semibold text-[#4B1D2A]">
                                {searched && !error
                                    ? "No matching vendors found"
                                    : "Find your perfect vendor"}
                            </h3>

                            <p className="mt-2 max-w-sm text-xs leading-6 text-[#9A8588]">
                                {searched && !error
                                    ? "Try another city, event or service to discover more options."
                                    : "Choose your city, event and service to find trusted vendors for your celebration."}
                            </p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

function Detail({
    label,
    value
}: {
    label: string;
    value?: string;
}) {
    return (
        <div className="min-w-0">
            <p className="text-[10px] font-semibold text-[#5C3A43]">
                {label}
            </p>

            <p className="mt-1 break-words text-[11px] leading-5 text-[#8C777C]">
                {value || "Not provided"}
            </p>
        </div>
    );
}

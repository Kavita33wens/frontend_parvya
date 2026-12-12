
import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;
const API = `${API_URL}/vendor`;

interface VendorFormState {
    emailid: string;
    name: string;
    contact: string;
    business: string;
    area: string;
    address: string;
    city: string;
    estd: string;
    selcate: string[];
    website: string;
    insta: string;
    shoppic: File | null;
    certpic: File | null;
}

const initial_obj: VendorFormState = {
    emailid: "",
    name: "",
    contact: "",
    business: "",
    area: "",
    address: "",
    city: "",
    estd: "",
    selcate: [],
    website: "",
    insta: "",
    shoppic: null,
    certpic: null,
};


const inputClass =
    "w-full min-w-0 rounded-xl border border-[#E8D8C8] bg-[#FFFCF8] px-4 py-3.5 text-sm text-[#4B1D2A] shadow-sm outline-none transition placeholder:text-[#A9958F] hover:border-[#D8B7B0] focus:border-[#9B4A59] focus:ring-4 focus:ring-[#9B4A59]/10";

function Field({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) {
    return (
        <label className="block min-w-0">
            <span className="mb-2.5 block text-sm font-semibold text-[#4B1D2A]">
                {label}
            </span>
            {children}
        </label>
    );
}

function VendorRegister() {
    const [obj, setObj] = useState<VendorFormState>(initial_obj);
    const [categoryChoice, setCategoryChoice] = useState("");
    const [shopPrev, setShopPrev] = useState<string | null>(null);
    const [certPrev, setCertPrev] = useState<string | null>(null);
    const [message, setMessage] = useState("");

    const categories = [
        "Decoration",
        "Photography",
        "Catering",
        "Cakes",
        "Venue",
        "Music and DJ",
        "Makeup Artist",
        "Wedding Planner",
    ];

    function doUpdateObj(
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = event.target;
        setObj((prev) => ({ ...prev, [name]: value }));
    }

    function addCategory() {
        if (categoryChoice && !obj.selcate.includes(categoryChoice)) {
            setObj((prev) => ({
                ...prev,
                selcate: [...prev.selcate, categoryChoice],
            }));
        }
        setCategoryChoice("");
    }

    function removeCategory(category: string) {
        setObj((prev) => ({
            ...prev,
            selcate: prev.selcate.filter((item) => item !== category),
        }));
    }

    function doShowShopPrev(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        if (file) {
            setObj((prev) => ({ ...prev, shoppic: file }));
            setShopPrev(URL.createObjectURL(file));
        }
    }

    function doShowCertPrev(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        if (file) {
            setObj((prev) => ({ ...prev, certpic: file }));
            setCertPrev(URL.createObjectURL(file));
        }
    }

    function makeFormData() {
        const frmData = new FormData();

        frmData.append("emailid", obj.emailid);
        frmData.append("name", obj.name);
        frmData.append("contact", obj.contact);
        frmData.append("business", obj.business);
        frmData.append("area", obj.area);
        frmData.append("address", obj.address);
        frmData.append("city", obj.city);
        frmData.append("estd", obj.estd);
        frmData.append("selcate", obj.selcate.join(","));
        frmData.append("website", obj.website);
        frmData.append("insta", obj.insta);

        if (obj.shoppic) frmData.append("shoppic", obj.shoppic);
        if (obj.certpic) frmData.append("certpic", obj.certpic);

        return frmData;
    }

    async function doFormSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setMessage("");

        try {
            const resp = await axios.post(
                `${API}/save`,
                makeFormData()
            );
            

            setMessage(
                resp.data.msg || "Vendor registered successfully."
            );
        } catch (error) {
            console.error(error);
            setMessage("Registration failed. Please check the backend.");
        }
    }

    async function doFindRecord() {
        if (!obj.emailid?.trim()) {
            setMessage("Please enter an email ID first.");
            return;
        }

        try {
            
               const resp = await axios.post(
                   `${API}/do-find`,
                   new URLSearchParams({ emailid: obj.emailid })
               );
                

            if (resp.data.status === true && resp.data.msg) {
                const record = resp.data.msg;

                setObj({
                    ...initial_obj,
                    ...record,
                    selcate: Array.isArray(record.selcate)
                        ? record.selcate
                        : typeof record.selcate === "string"
                            ? record.selcate.split(",").filter(Boolean)
                            : [],
                    shoppic: null,
                    certpic: null,
                });

                setShopPrev(record.shoppicurl || null);
                setCertPrev(record.certpicurl || null);

                setMessage("Vendor record fetched successfully.");
            } else {
                setMessage("No vendor record found.");
            }
        } catch (error) {
            console.error("Find vendor error:", error);
            setMessage("Fetch failed. Please check the backend route.");
        }
    }

    async function doUpdateRecord() {
        if (!obj.emailid.trim()) {
            setMessage("Enter the vendor email ID first.");
            return;
        }

        try {
            const resp = await axios.post(
                `${API}/update`,
                makeFormData()
            );

            if (resp.data.status === true) {
                setMessage(resp.data.msg);
                console.log(
                    "Vendor updated successfully:",
                    resp.data.data
                );
            } else {
                setMessage(resp.data.msg || "Vendor update failed.");
            }
        } catch (error) {
            console.error("Update error:", error);
            setMessage("Update failed. Check the backend terminal.");
        }
    }

    const sectionTitle =
        "mb-6 flex items-center gap-3 border-b border-[#E8D8C8] pb-4 font-serif text-xl font-semibold text-[#4B1D2A]";

    const numberBadge =
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8D8C8] text-sm font-bold text-[#9B4A59]";

    return (
        <main className="min-h-screen bg-[#FFFCF8] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">

            <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[#E8D8C8] bg-white shadow-[0_25px_80px_rgba(75,29,42,0.09)]">

                {/* HEADER */}

                <header className="relative overflow-hidden bg-[#4B1D2A] px-6 py-10 text-[#FFFCF8] sm:px-10 sm:py-14">

                    <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#D8B7B0]/20" />
                    <div className="absolute -right-8 -top-12 h-52 w-52 rounded-full border border-[#D8B7B0]/20" />
                    <div className="absolute -bottom-28 right-52 h-64 w-64 rounded-full bg-[#D8B7B0]/10" />

                    <div className="relative z-10">

                        <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D8B7B0]/30 bg-white/5 px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#D8B7B0]" />
                            <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#E8D8C8]">
                                PARVYA / PARTNER REGISTRATION
                            </span>
                        </div>

                        <h1 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
                            Let your business
                            <span className="block italic text-[#D8B7B0]">
                                be part of something beautiful.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-[#FFFCF8]/75 sm:text-base">
                            Create your vendor profile and help people
                            discover the services that bring their
                            celebrations to life.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            {[
                                "Easy registration",
                                "Showcase your services",
                                "Reach more customers",
                            ].map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-[#FFFCF8]"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                    </div>
                </header>

                {/* FORM */}

                <form
                    onSubmit={doFormSubmit}
                    className="space-y-11 px-5 py-8 sm:px-10 sm:py-12"
                >

                    {/* SECTION 01 */}

                    <section>
                        <h2 className={sectionTitle}>
                            <span className={numberBadge}>01</span>
                            Vendor details
                        </h2>

                        <div className="grid grid-cols-1 gap-x-7 gap-y-6 md:grid-cols-2">

                            <Field label="Email address *">
                                <input
                                    required
                                    type="email"
                                    name="emailid"
                                    value={obj.emailid}
                                    onChange={doUpdateObj}
                                    placeholder="you@example.com"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Find an existing profile">
                                <button
                                    type="button"
                                    onClick={doFindRecord}
                                    className="w-full rounded-xl border border-[#D8B7B0] bg-[#FBF5F1] px-4 py-3.5 text-sm font-semibold text-[#4B1D2A] transition hover:border-[#9B4A59] hover:bg-[#F5EAE6] focus:outline-none focus:ring-4 focus:ring-[#9B4A59]/10"
                                >
                                    <span className="mr-2 text-lg">⌕</span>
                                    Fetch vendor details
                                </button>
                            </Field>

                            <Field label="Full name *">
                                <input
                                    required
                                    name="name"
                                    value={obj.name}
                                    onChange={doUpdateObj}
                                    placeholder="Your full name"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Contact number *">
                                <input
                                    required
                                    type="tel"
                                    name="contact"
                                    value={obj.contact}
                                    onChange={doUpdateObj}
                                    placeholder="Enter phone number"
                                    className={inputClass}
                                />
                            </Field>

                        </div>
                    </section>

                    {/* SECTION 02 */}

                    <section>
                        <h2 className={sectionTitle}>
                            <span className={numberBadge}>02</span>
                            Business information
                        </h2>

                        <div className="grid grid-cols-1 gap-x-7 gap-y-6 md:grid-cols-2 lg:grid-cols-3">

                            <Field label="Business name *">
                                <input
                                    required
                                    name="business"
                                    value={obj.business}
                                    onChange={doUpdateObj}
                                    placeholder="Your business name"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Area / locality *">
                                <input
                                    required
                                    name="area"
                                    value={obj.area}
                                    onChange={doUpdateObj}
                                    placeholder="Neighbourhood or area"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="City *">
                                <input
                                    required
                                    name="city"
                                    value={obj.city}
                                    onChange={doUpdateObj}
                                    placeholder="Your city"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Business address *">
                                <input
                                    required
                                    name="address"
                                    value={obj.address}
                                    onChange={doUpdateObj}
                                    placeholder="Complete business address"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Established in">
                                <input
                                    type="number"
                                    name="estd"
                                    min="1900"
                                    max={new Date().getFullYear()}
                                    value={obj.estd}
                                    onChange={doUpdateObj}
                                    placeholder="e.g. 2020"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Website (optional)">
                                <input
                                    type="url"
                                    name="website"
                                    value={obj.website}
                                    onChange={doUpdateObj}
                                    placeholder="https://example.com"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Instagram ID (optional)">
                                <input
                                    name="insta"
                                    value={obj.insta}
                                    onChange={doUpdateObj}
                                    placeholder="@yourbusiness"
                                    className={inputClass}
                                />
                            </Field>

                        </div>
                    </section>

                    {/* SECTION 03 */}

                    <section>
                        <h2 className={sectionTitle}>
                            <span className={numberBadge}>03</span>
                            Services you offer
                        </h2>

                        <p className="-mt-2 mb-6 text-sm leading-7 text-[#8C7775]">
                            Choose all the categories that match your
                            business. You can add more than one.
                        </p>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                            <Field label="Choose a category">
                                <div className="flex flex-col gap-3 sm:flex-row">

                                    <select
                                        value={categoryChoice}
                                        onChange={(event) =>
                                            setCategoryChoice(event.target.value)
                                        }
                                        className={inputClass}
                                    >
                                        <option value="">Select a service</option>

                                        {categories.map((category) => (
                                            <option
                                                key={category}
                                                value={category}
                                            >
                                                {category}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        type="button"
                                        onClick={addCategory}
                                        className="shrink-0 rounded-xl bg-[#4B1D2A] px-6 py-3.5 text-sm font-semibold text-[#FFFCF8] transition hover:bg-[#9B4A59] focus:outline-none focus:ring-4 focus:ring-[#9B4A59]/15"
                                    >
                                        + Add
                                    </button>

                                </div>
                            </Field>

                            <Field label="Selected categories">
                                <input
                                    readOnly
                                    value={obj.selcate.join(", ")}
                                    placeholder="Your selected services appear here"
                                    className={`${inputClass} bg-[#FBF5F1]`}
                                />

                                {obj.selcate.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setObj((prev) => ({
                                                ...prev,
                                                selcate: [],
                                            }))
                                        }
                                        className="mt-3 text-xs font-semibold text-[#9B4A59] hover:underline"
                                    >
                                        Clear all selections
                                    </button>
                                )}
                            </Field>

                        </div>

                        {obj.selcate.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-2.5">
                                {obj.selcate.map((category) => (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() => removeCategory(category)}
                                        title={`Remove ${category}`}
                                        className="inline-flex items-center gap-3 rounded-full border border-[#D8B7B0] bg-[#FBF1EE] px-4 py-2.5 text-xs font-semibold text-[#4B1D2A] transition hover:border-[#9B4A59] hover:bg-[#F3E2DF]"
                                    >
                                        {category}
                                        <span className="text-base text-[#9B4A59]">
                                            ×
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* SECTION 04 */}

                    <section>
                        <h2 className={sectionTitle}>
                            <span className={numberBadge}>04</span>
                            Photos & documents
                        </h2>

                        <p className="-mt-2 mb-6 text-sm leading-7 text-[#8C7775]">
                            Add a shop photo and business certificate to
                            make your profile more trustworthy. These
                            are optional.
                        </p>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                            {/* SHOP IMAGE */}

                            <Field label="Shop picture">
                                <div className="rounded-2xl border border-dashed border-[#D8B7B0] bg-[#FBF5F1] p-5 transition hover:border-[#9B4A59]">

                                    <div className="mb-5 flex items-center gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8D8C8] text-xl text-[#4B1D2A]">
                                            ▧
                                        </div>

                                        <div>
                                            <p className="text-sm font-semibold text-[#4B1D2A]">
                                                Show your business
                                            </p>
                                            <p className="mt-1 text-xs text-[#9B8580]">
                                                JPG, PNG or other image
                                            </p>
                                        </div>
                                    </div>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={doShowShopPrev}
                                        className="w-full text-xs text-[#806B68] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#E8D8C8] file:px-4 file:py-2.5 file:font-semibold file:text-[#4B1D2A] hover:file:bg-[#D8B7B0]"
                                    />

                                    {shopPrev && (
                                        <img
                                            src={shopPrev}
                                            alt="Shop preview"
                                            className="mt-5 h-48 w-full rounded-xl border border-[#E8D8C8] object-cover"
                                        />
                                    )}

                                </div>
                            </Field>

                            {/* CERTIFICATE */}

                            <Field label="Business certificate (if available)">
                                <div className="rounded-2xl border border-dashed border-[#D8B7B0] bg-[#FBF5F1] p-5 transition hover:border-[#9B4A59]">

                                    <div className="mb-5 flex items-center gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8D8C8] text-xl text-[#4B1D2A]">
                                            ▤
                                        </div>

                                        <div>
                                            <p className="text-sm font-semibold text-[#4B1D2A]">
                                                Verify your business
                                            </p>
                                            <p className="mt-1 text-xs text-[#9B8580]">
                                                Image or PDF file
                                            </p>
                                        </div>
                                    </div>

                                    <input
                                        type="file"
                                        accept="image/*,.pdf"
                                        onChange={doShowCertPrev}
                                        className="w-full text-xs text-[#806B68] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#E8D8C8] file:px-4 file:py-2.5 file:font-semibold file:text-[#4B1D2A] hover:file:bg-[#D8B7B0]"
                                    />

                                    {certPrev && (
                                        <img
                                            src={certPrev}
                                            alt="Certificate preview"
                                            className="mt-5 h-48 w-full rounded-xl border border-[#E8D8C8] bg-white object-contain"
                                        />
                                    )}

                                </div>
                            </Field>

                        </div>
                    </section>

                    {/* MESSAGE */}

                    {message && (
                        <p
                            role="status"
                            className="rounded-xl border border-[#D8B7B0] bg-[#FBF1EE] px-5 py-4 text-sm font-medium text-[#4B1D2A]"
                        >
                            {message}
                        </p>
                    )}

                    {/* ACTION BUTTONS */}

                    <div className="flex flex-col gap-3 border-t border-[#E8D8C8] pt-7 sm:flex-row sm:justify-end">

                        <button
                            type="button"
                            onClick={doUpdateRecord}
                            className="rounded-xl border border-[#9B4A59] bg-white px-7 py-3.5 text-sm font-semibold text-[#4B1D2A] transition hover:bg-[#FBF1EE] focus:outline-none focus:ring-4 focus:ring-[#9B4A59]/10"
                        >
                            ↻ Update vendor
                        </button>

                        <button
                            type="submit"
                            className="rounded-xl bg-[#4B1D2A] px-8 py-3.5 text-sm font-semibold text-[#FFFCF8] shadow-lg shadow-[#4B1D2A]/15 transition hover:-translate-y-0.5 hover:bg-[#9B4A59] focus:outline-none focus:ring-4 focus:ring-[#9B4A59]/20"
                        >
                            Save vendor profile
                            <span className="ml-2">→</span>
                        </button>

                    </div>
                </form>
            </div>

            {/* BOTTOM TEXT */}

            <p className="mt-7 text-center text-[10px] font-semibold uppercase tracking-[3px] text-[#A58D85]">
                PARVYA · Bringing celebrations to life
            </p>

        </main>
    );
}

export default VendorRegister;

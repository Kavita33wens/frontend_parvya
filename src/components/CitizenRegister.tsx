import {
    useEffect,
    useState,
    type ChangeEvent,
    type FormEvent,
    type ReactNode,
} from "react";
const API_URL = import.meta.env.VITE_API_URL;
const API = `${API_URL}/citizen`;
type CitizenForm = {
    emailid: string;
    contact: string;
    acardno: string;
    name: string;
    dob: string;
    gender: string;
    address: string;
    city: string;
};

const initialForm: CitizenForm = {
    emailid: "",
    contact: "",
    acardno: "",
    name: "",
    dob: "",
    gender: "",
    address: "",
    city: "",
};



export default function CitizenRegister() {
    const [obj, setObj] = useState<CitizenForm>(initialForm);
    const [frontpic, setFrontpic] = useState<File | null>(null);
    const [backpic, setBackpic] = useState<File | null>(null);
    const [frontPreview, setFrontPreview] = useState("");
    const [backPreview, setBackPreview] = useState("");
    const [isAiScanning, setIsAiScanning] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [aiStatusMsg, setAiStatusMsg] = useState("");
    const [statusType, setStatusType] = useState<"" | "success" | "error">("");

    useEffect(() => {
        return () => {
            if (frontPreview) URL.revokeObjectURL(frontPreview);
            if (backPreview) URL.revokeObjectURL(backPreview);
        };
    }, [frontPreview, backPreview]);

    const updateField = (
        e: ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;

        setObj((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImage = (
        e: ChangeEvent<HTMLInputElement>,
        side: "front" | "back"
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const preview = URL.createObjectURL(file);

        if (side === "front") {
            setFrontpic(file);
            setFrontPreview(preview);
        } else {
            setBackpic(file);
            setBackPreview(preview);
        }

        setAiStatusMsg("");
        setStatusType("");
        e.target.value = "";
    };

    const triggerGenAiOcr = async () => {
        if (!frontpic && !backpic) {
            setAiStatusMsg("Please upload at least one Aadhaar image.");
            setStatusType("error");
            return;
        }

        try {
            setIsAiScanning(true);
            setAiStatusMsg("AI is extracting your details...");
            setStatusType("");

            const formData = new FormData();

            if (frontpic) formData.append("frontpic", frontpic);
            if (backpic) formData.append("backpic", backpic);

            const response = await fetch(`${API}/ocr-aadhaar`, {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || data.error || "Could not extract Aadhaar details."
                );
            }

            const extracted = data.extracted;

            setObj((prev) => ({
                ...prev,
                acardno:
                    extracted.acardno ?? extracted.aadhaarNumber ?? prev.acardno,
                name: extracted.name ?? prev.name,
                dob: extracted.dob ?? extracted.dateOfBirth ?? prev.dob,
                gender: extracted.gender ?? prev.gender,
                address: extracted.address ?? prev.address,
                city: extracted.city ?? prev.city,
            }));

            setAiStatusMsg(
                "Details extracted successfully. Review and edit the fields below."
            );
            setStatusType("success");
        } catch (error) {
            setAiStatusMsg(
                error instanceof Error ? error.message : "AI extraction failed."
            );
            setStatusType("error");
        } finally {
            setIsAiScanning(false);
        }
    };

    const doRegister = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!obj.name.trim() || !obj.emailid.trim() || !obj.contact.trim()) {
            setAiStatusMsg("Please fill in your name, email and mobile number.");
            setStatusType("error");
            return;
        }

        try {
            setIsSaving(true);
            setAiStatusMsg("");
            setStatusType("");

            const response = await fetch(`${API}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(obj),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || data.error || "Registration failed.");
            }

            setAiStatusMsg(data.message || "Registration successful!");
            setStatusType("success");

            setObj(initialForm);
            setFrontpic(null);
            setBackpic(null);
            setFrontPreview("");
            setBackPreview("");
        } catch (error) {
            setAiStatusMsg(
                error instanceof Error ? error.message : "Registration failed."
            );
            setStatusType("error");
        } finally {
            setIsSaving(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-[#E8D8C8] bg-white px-3 py-2.5 text-sm text-[#4B1D2A] outline-none transition placeholder:text-[#9A8588] focus:border-[#9B4A59] focus:ring-2 focus:ring-[#D8B7B0]/35";

    return (
        <main className="min-h-screen bg-[#FFFCF8] px-4 py-8 sm:px-6 lg:py-12">
            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <header className="relative mb-8 overflow-hidden rounded-4xl bg-linear-to-br from-[#4B1D2A] via-[#5B2635] to-[#9B4A59] px-6 py-9 text-white shadow-[0_24px_60px_rgba(75,29,42,0.22)] sm:px-10 sm:py-12">
                    <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-32 border-white/10" />                 
                     <div className="pointer-events-none absolute -bottom-24 right-28 h-48 w-48 rounded-full bg-[#D8B7B0]/10" />                    
                    <div className="relative z-10">               
                         <p className="mb-3 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8D8C8]">
                        Citizen Portal
                    </p>

                        <h1 className="max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                            Citizen Registration
                        </h1>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#F1E4E0]/90 sm:text-base">
                            Upload your Aadhaar, extract details with AI and complete your
                            registration.
                        </p>
                    </div>
                </header>

                <form onSubmit={doRegister} className="space-y-5">

                    {/* Aadhaar Upload */}
                    <section className="rounded-3xl border border-[#E8D8C8] bg-white p-5 shadow-[0_12px_35px_rgba(75,29,42,0.06)] sm:p-7">
                        <SectionTitle number="01" title="Aadhaar Documents" />

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <UploadBox
                                title="Front Side"
                                preview={frontPreview}
                                onChange={(e) => handleImage(e, "front")}
                            />

                            <UploadBox
                                title="Back Side"
                                preview={backPreview}
                                onChange={(e) => handleImage(e, "back")}
                            />
                        </div>

                        <button
                            type="button"
                            onClick={triggerGenAiOcr}
                            disabled={isAiScanning}
                            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#4B1D2A] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#4B1D2A]/15 transition hover:-translate-y-0.5 hover:bg-[#9B4A59] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <span>{isAiScanning ? "⏳" : "✦"}</span>
                            {isAiScanning ? "Extracting..." : "Extract Details with AI"}
                        </button>

                        {aiStatusMsg && (
                            <p
                                role="status"
                                className={`mt-4 rounded-lg border px-4 py-3 text-sm ${statusType === "success"
                                    ? "border-[#D8B7B0] bg-[#F1E4E0] text-[#4B1D2A]"
                                    : statusType === "error"
                                        ? "border-[#D8B7B0] bg-[#F1E4E0] text-[#4B1D2A]"
                                        : "border-[#E8D8C8] bg-[#FFFCF8] text-[#5D3A43]"
                                    }`}
                            >
                                {aiStatusMsg}
                            </p>
                        )}
                    </section>

                    {/* Personal Information */}
                    <section className="rounded-3xl border border-[#E8D8C8] bg-white p-5 shadow-[0_12px_35px_rgba(75,29,42,0.06)] sm:p-7">
                        <SectionTitle number="02" title="Personal Information" />

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field label="Full Name" required>
                                <input
                                    className={inputClass}
                                    name="name"
                                    value={obj.name}
                                    onChange={updateField}
                                    placeholder="Enter full name"
                                    required
                                />
                            </Field>

                            <Field label="Date of Birth">
                                <input
                                    className={inputClass}
                                    type="text"
                                    name="dob"
                                    value={obj.dob}
                                    onChange={updateField}
                                    placeholder="DD/MM/YYYY"
                                />
                            </Field>

                            <Field label="Gender">
                                <input
                                    className={inputClass}
                                    name="gender"
                                    value={obj.gender}
                                    onChange={updateField}
                                    placeholder="gender"

                                />
                            </Field>

                            <Field label="Aadhaar Number">
                                <input
                                    className={inputClass}
                                    name="acardno"
                                    value={obj.acardno}
                                    onChange={updateField}
                                    placeholder="Enter Aadhaar number"
                                    inputMode="numeric"
                                />
                            </Field>
                        </div>
                    </section>

                    {/* Contact Information */}
                    <section className="rounded-3xl border border-[#E8D8C8] bg-white p-5 shadow-[0_12px_35px_rgba(75,29,42,0.06)] sm:p-7">
                        <SectionTitle number="03" title="Contact Information" />

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field label="Email Address" required>
                                <input
                                    className={inputClass}
                                    type="email"
                                    name="emailid"
                                    value={obj.emailid}
                                    onChange={updateField}
                                    placeholder="Enter email address"
                                    required
                                />
                            </Field>

                            <Field label="Mobile Number" required>
                                <input
                                    className={inputClass}
                                    type="tel"
                                    name="contact"
                                    value={obj.contact}
                                    onChange={updateField}
                                    placeholder="Enter mobile number"
                                    required
                                />
                            </Field>
                        </div>
                    </section>

                    {/* Address */}
                    <section className="rounded-3xl border border-[#E8D8C8] bg-white p-5 shadow-[0_12px_35px_rgba(75,29,42,0.06)] sm:p-7">
                        <SectionTitle number="04" title="Address Details" />

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <Field label="Full Address">
                                    <textarea
                                        className={inputClass}
                                        name="address"
                                        value={obj.address}
                                        onChange={updateField}
                                        placeholder="Enter full address"
                                        rows={3}
                                    />
                                </Field>
                            </div>

                            <Field label="City">
                                <input
                                    className={inputClass}
                                    name="city"
                                    value={obj.city}
                                    onChange={updateField}
                                    placeholder="Enter city"
                                />
                            </Field>
                        </div>
                    </section>

                    {/* Submit */}
                    <div className="flex flex-col gap-3 rounded-2xl border border-[#E8D8C8] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-[#805D65]">
                            Fields marked <span className="text-[#9B4A59]">*</span> are
                            required.
                        </p>

                        <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex items-center justify-center rounded-xl bg-[#4B1D2A] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4B1D2A]/20 transition hover:-translate-y-0.5 hover:bg-[#9B4A59] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSaving ? "Registering..." : "Submit Registration"}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}

function SectionTitle({
    number,
    title,
}: {
    number: string;
    title: string;
}) {
    return (
        <div className="mb-6 flex items-center gap-3 border-b border-[#E8D8C8] pb-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1E4E0] text-xs font-bold tracking-wide text-[#4B1D2A]">
                {number}
            </span>

            <h2 className="text-lg font-bold text-[#4B1D2A]">{title}</h2>
        </div>
    );
}

function Field({
    label,
    required,
    children,
}: {
    label: string;
    required?: boolean;
    children: ReactNode;
}) {
    return (
        <div>
            <label className="mb-1.5 block text-sm font-medium text-[#5D3A43]">
                {label}
                {required && <span className="ml-1 text-[#9B4A59]">*</span>}
            </label>

            {children}
        </div>
    );
}

function UploadBox({
    title,
    preview,
    onChange,
}: {
    title: string;
    preview: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}) {
    return (
        <div className="rounded-2xl border-2 border-dashed border-[#D8B7B0] bg-[#FFFCF8] p-4 transition hover:border-[#9B4A59]">
            <p className="mb-3 text-sm font-semibold text-[#5D3A43]">{title}</p>

            {preview ? (
                <img
                    src={preview}
                    alt={`Aadhaar ${title}`}
                    className="mb-3 h-40 w-full rounded-lg border border-[#E8D8C8] bg-white object-contain"
                />
            ) : (
                <div className="mb-3 flex h-40 flex-col items-center justify-center rounded-xl border border-[#E8D8C8] bg-white text-center">
                    <span className="mb-2 text-3xl">▧</span>
                    <p className="text-sm text-[#805D65]">No image selected</p>
                </div>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D8B7B0] bg-white px-4 py-3 text-sm font-semibold text-[#4B1D2A] transition hover:bg-[#F1E4E0]">
                <span>＋</span>
                {preview ? "Change Image" : "Choose Image"}

                <input
                    type="file"
                    accept="image/*"
                    onChange={onChange}
                    className="hidden"
                />
            </label>
        </div>
    );
}
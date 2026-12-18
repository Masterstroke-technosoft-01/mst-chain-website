"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Rocket,
  UploadCloud,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  GOOGLE APPS SCRIPT ENDPOINT (SAME SHEET)                                  */
/* -------------------------------------------------------------------------- */
const AMBASSADOR_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzEF5zGygcyUsmhb388pCpvBeiisIEZ5oFvWoPbF2xzjh31X_5WAqTMAG0fDrFkX8Eh/exec";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

export type AmbassadorPayload = {
  universityName: string;
  department: string;
  city: string;
  state: string;
  universityType: string;
  role: string;
  studentName: string;
  studentYear: string;
  studentEmail: string;
  studentWhatsapp: string;
  studentProfile: string;
  studentMotivation: string;
  facultyName: string;
  facultyDesignation: string;
  facultyDepartment: string;
  facultyEmail: string;
  facultyMobile: string;
  expectedMembers: string;
  deliverables: string;
  initiatives: string;
  initiativePlan: string;
  logoBase64: string | null;
  logoName: string | null;
};

export const submitAmbassadorForm = async (data: AmbassadorPayload) => {
  const response = await fetch(AMBASSADOR_APPS_SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(data),
  });
  return response.json();
};

/* -------------------------------------------------------------------------- */
/*  FORM OPTIONS & CONSTANTS                                                  */
/* -------------------------------------------------------------------------- */
const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi (NCT)",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Other / Union Territory",
];

const STATE_CITIES: Record<string, string[]> = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Rajahmundry", "Tirupati", "Kakinada", "Kadapa", "Anantapur", "Eluru", "Ongole", "Other"],
  "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat", "Tawang", "Ziro", "Other"],
  "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Other"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Arrah", "Begusarai", "Katihar", "Other"],
  "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba", "Rajnandgaon", "Durg", "Other"],
  "Delhi (NCT)": ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi", "Central Delhi", "Dwarka", "Rohini", "Other"],
  "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda", "Other"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar", "Junagadh", "Anand", "Navsari", "Morbi", "Other"],
  "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala", "Karnal", "Hisar", "Rohtak", "Sonipat", "Yamunanagar", "Panchkula", "Other"],
  "Himachal Pradesh": ["Shimla", "Dharamshala", "Mandi", "Solan", "Baddi", "Hamirpur", "Other"],
  "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Hazaribagh", "Deoghar", "Other"],
  "Karnataka": ["Bengaluru", "Mysuru", "Hubballi-Dharwad", "Mangaluru", "Belagavi", "Kalaburagi", "Davanagere", "Ballari", "Shivamogga", "Tumakuru", "Other"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Kollam", "Thrissur", "Kannur", "Alappuzha", "Kottayam", "Other"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Dewas", "Satna", "Ratlam", "Rewa", "Other"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Chhatrapati Sambhajinagar (Aurangabad)", "Solapur", "Amravati", "Kolhapur", "Navi Mumbai", "Sangli", "Jalgaon", "Akola", "Nanded", "Other"],
  "Manipur": ["Imphal", "Churachandpur", "Thoubal", "Other"],
  "Meghalaya": ["Shillong", "Tura", "Jowai", "Other"],
  "Nagaland": ["Kohima", "Dimapur", "Mokokchung", "Other"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore", "Other"],
  "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Pathankot", "Hoshiarpur", "Other"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Ajmer", "Udaipur", "Bhilwara", "Alwar", "Sikar", "Other"],
  "Sikkim": ["Gangtok", "Namchi", "Gyalshing", "Other"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tiruppur", "Erode", "Vellore", "Tirunelveli", "Thanjavur", "Other"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam", "Ramagundam", "Mahbubnagar", "Other"],
  "Tripura": ["Agartala", "Dharmanagar", "Udaipur", "Other"],
  "Uttar Pradesh": ["Kanpur", "Lucknow", "Noida", "Greater Noida", "Ghaziabad", "Varanasi", "Agra", "Prayagraj", "Meerut", "Bareilly", "Aligarh", "Moradabad", "Gorakhpur", "Jhansi", "Saharanpur", "Mathura", "Ayodhya", "Other"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rishikesh", "Nainital", "Other"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Kharagpur", "Bardhaman", "Other"],
  "Other / Union Territory": ["Other"],
};

const UNIVERSITY_TYPES = [
  "IIT / NIT / IIIT",
  "Central University",
  "State University",
  "Deemed University",
  "Private University",
  "Engineering College (Affiliated)",
  "Arts & Science College",
  "Management Institute",
  "Other",
];

const DELIVERABLES = [
  "💻 Technical Sessions",
  "⚡ Builder Activities",
  "🎤 Workshops",
  "📢 Community Activities",
  "📱 Social Media Content",
  "🧑‍💻 Developer Onboarding",
  "📊 Ecosystem Report",
  "🏆 Hackathon",
];

const INITIATIVES = [
  {
    emoji: "🏛️",
    title: "MST Blockchain Club (MBC)",
    tag: "Mandatory",
    desc: "Dedicated blockchain club for Web3 activities, workshops, hackathons, and student innovation on the MST ecosystem.",
    mandatory: true,
  },
  {
    emoji: "🔬",
    title: "Blockchain CoE Labs & Research Center",
    desc: "Advanced blockchain labs and research center for development, R&D, and startup innovation within the institution.",
    mandatory: false,
  },
  {
    emoji: "🔗",
    title: "Private Institutional Blockchain",
    desc: "Dedicated private blockchain network for secure on-chain institutional operations, governance, and internal workflows.",
    mandatory: false,
  },
  {
    emoji: "🎓",
    title: "On-Chain Certification System",
    desc: "Blockchain verification for certificates, mark sheets, bonafide documents, and academic records — tamper-proof and instantly verifiable.",
    mandatory: false,
  },
  {
    emoji: "📄",
    title: "Blockchain Document Digitalization",
    desc: "Convert physical documents to blockchain-based digital records with a smart student ID card system for seamless campus operations.",
    mandatory: false,
  },
];

const STEP_LABELS = [
  "College Info",
  "Your Role",
  "Your Details",
  "Deliverables",
  "Review & Submit",
];

type FormState = {
  universityName: string;
  department: string;
  city: string;
  customCity: string;
  state: string;
  universityType: string;
  logoFile: File | null;
  role: "" | "student" | "faculty";
  student: {
    name: string;
    year: string;
    email: string;
    whatsapp: string;
    profile: string;
    motivation: string;
  };
  faculty: {
    name: string;
    designation: string;
    department: string;
    email: string;
    mobile: string;
  };
  expectedMembers: string;
  deliverables: string[];
  agree: boolean;
  initiativePlan: string;
  initiatives: string[];
};

function initialFormState(): FormState {
  return {
    universityName: "",
    department: "",
    city: "",
    customCity: "",
    state: "",
    universityType: "",
    logoFile: null,
    role: "",
    student: { name: "", year: "", email: "", whatsapp: "", profile: "", motivation: "" },
    faculty: { name: "", designation: "", department: "", email: "", mobile: "" },
    expectedMembers: "",
    deliverables: [],
    agree: false,
    initiativePlan: "",
    initiatives: ["MST Blockchain Club (MBC)"],
  };
}

function StepDots({ step }: { step: number }) {
  return (
    <div className="grid grid-cols-5 gap-2 mb-8 sm:mb-10">
      {STEP_LABELS.map((label, i) => (
        <div key={label} className="relative flex flex-col items-center">
          {i < STEP_LABELS.length - 1 && (
            <div
              aria-hidden="true"
              className={`absolute top-4 left-[calc(50%+20px)] right-[calc(-50%+20px)] h-[1.5px] transition-colors ${
                i < step ? "bg-[#E22B35]" : "bg-black/10 dark:bg-white/10"
              }`}
            />
          )}
          <div
            className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-colors ${
              i < step
                ? "bg-[#E22B35] text-white"
                : i === step
                ? "bg-[#E22B35] text-white ring-4 ring-[#E22B35]/20"
                : "bg-black/5 dark:bg-white/10 text-[#6B7280] dark:text-[#9AA3A6]"
            }`}
          >
            {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
          </div>
          <span
            className={`mt-2.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-center hidden sm:block whitespace-nowrap ${
              i === step
                ? "text-[#E22B35]"
                : "text-[#6B7280] dark:text-[#9AA3A6]"
            }`}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

function FieldLabel({
  children,
  required,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#374151] dark:text-[#C6CCCD] mb-2">
      {children} {required && <span className="text-[#E22B35]">*</span>}
    </label>
  );
}

function FieldAlert({
  type = "error",
  children,
}: {
  type?: "error" | "success";
  children?: React.ReactNode;
}) {
  if (!children) return null;
  if (type === "success") {
    return (
      <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-emerald-600 dark:text-emerald-400 mt-1.5">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>{children}</span>
      </p>
    );
  }
  return (
    <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#E22B35] mt-1.5">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

const inputBaseClass =
  "w-full px-4 py-3 rounded-[4px] border text-sm text-[#131314] dark:text-white bg-[#F8F8F7] dark:bg-white/[0.03] placeholder:text-[#6B7280] dark:placeholder:text-[#8E94A0] focus:outline-none transition-colors";

const getInputClass = (hasError: boolean) =>
  `${inputBaseClass} ${
    hasError
      ? "border-[#E22B35] bg-[#E22B35]/[0.04] dark:bg-[#E22B35]/10 focus:border-[#E22B35]"
      : "border-black/15 dark:border-white/15 focus:border-[#E22B35]"
  }`;

const selectOptionClass = "bg-white dark:bg-[#0D0F14] text-[#131314] dark:text-white";

export default function UniversityRegistrationForm({
  onClose,
}: {
  onClose?: () => void;
}) {
  const router = useRouter();
  const handleClose = onClose ?? (() => router.push("/ambassador"));

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialFormState());
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [attemptedNext, setAttemptedNext] = useState<Record<number, boolean>>({});
  const [notice, setNotice] = useState<{
    type: "warn" | "error" | "success";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(t);
  }, [notice]);

  const markTouched = (field: string) =>
    setTouched((t) => ({ ...t, [field]: true }));
  const update = (patch: Partial<FormState>) =>
    setForm((f) => ({ ...f, ...patch }));
  const updateStudent = (patch: Partial<FormState["student"]>) =>
    setForm((f) => ({ ...f, student: { ...f.student, ...patch } }));
  const updateFaculty = (patch: Partial<FormState["faculty"]>) =>
    setForm((f) => ({ ...f, faculty: { ...f.faculty, ...patch } }));

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isFreeEmail = (em: string) =>
    /@(gmail|yahoo|outlook|hotmail|live|icloud|aol|rediffmail)\.com$/i.test(em || "");

  // Step 0 validation
  const s0Attempted = !!attemptedNext[0];
  const universityNameError =
    (s0Attempted || touched.universityName) && !form.universityName.trim()
      ? "Please enter your university name."
      : null;

  const departmentError =
    (s0Attempted || touched.department) && !form.department.trim()
      ? "Please enter your major / department name."
      : null;

  const stateError =
    (s0Attempted || touched.state) && !form.state
      ? "Please select your university state."
      : null;

  const cityError = (() => {
    if (!s0Attempted && !touched.city) return null;
    if (!form.state) return "Please select a state first.";
    if (!form.city) return "Please select or enter your university city.";
    return null;
  })();

  const customCityError =
    form.city === "Other" &&
    (s0Attempted || touched.customCity) &&
    !form.customCity?.trim()
      ? "Please enter your city name."
      : null;

  const universityTypeError =
    (s0Attempted || touched.universityType) && !form.universityType
      ? "Please select university type."
      : null;

  // Step 1 validation
  const s1Attempted = !!attemptedNext[1];
  const roleError =
    s1Attempted && !form.role
      ? "Please select whether you are applying as a Student or Faculty / Advisor."
      : null;

  // Step 2 validation - Student
  const s2Attempted = !!attemptedNext[2];
  const studentNameError =
    (s2Attempted || touched.studentName) && !form.student.name.trim()
      ? "Please enter your full name."
      : null;

  const studentYearError =
    (s2Attempted || touched.studentYear) && !form.student.year
      ? "Please select your current year / semester."
      : null;

  const studentEmailError = (() => {
    const val = form.student.email.trim();
    if ((s2Attempted || touched.studentEmail) && !val)
      return "Please enter your email address.";
    if (val && !emailRegex.test(val))
      return "Please enter a valid email address (e.g. name@university.edu).";
    return null;
  })();

  const studentWhatsappError = (() => {
    const val = form.student.whatsapp.trim();
    const digits = form.student.whatsapp.replace(/\D/g, "");
    if ((s2Attempted || touched.studentWhatsapp) && !val)
      return "Please enter your WhatsApp number.";
    if (val && digits.length < 10) {
      return `Please enter a valid 10-digit WhatsApp number (currently ${digits.length}/10 digits).`;
    }
    return null;
  })();

  const motivationLen = form.student.motivation.trim().length;
  const studentMotivationError = (() => {
    if ((s2Attempted || touched.studentMotivation) && motivationLen === 0) {
      return "Please complete this field: share why you want to lead MBC at your university (minimum 50 characters required).";
    }
    if (motivationLen > 0 && motivationLen < 50) {
      return `Please complete this field: minimum 50 characters required (currently ${motivationLen}/50 characters, ${50 - motivationLen} more needed).`;
    }
    return null;
  })();
  const studentMotivationSuccess =
    motivationLen >= 50
      ? `Minimum requirement met (${motivationLen} characters entered)`
      : null;

  // Step 2 validation - Faculty
  const facultyNameError =
    (s2Attempted || touched.facultyName) && !form.faculty.name.trim()
      ? "Please enter your full name."
      : null;

  const facultyDesignationError =
    (s2Attempted || touched.facultyDesignation) &&
    !form.faculty.designation.trim()
      ? "Please enter your designation (e.g. Professor / Head of Department)."
      : null;

  const facultyDepartmentError =
    (s2Attempted || touched.facultyDepartment) &&
    !form.faculty.department.trim()
      ? "Please enter your department name."
      : null;

  const facultyEmailError = (() => {
    const val = form.faculty.email.trim();
    if ((s2Attempted || touched.facultyEmail) && !val)
      return "Please enter your official institutional email.";
    if (val && !emailRegex.test(val))
      return "Please enter a valid email address (e.g. name@university.edu).";
    if (val && isFreeEmail(val)) {
      return "Personal email domains (Gmail, Yahoo, Outlook, etc.) are not accepted. Please use your official university domain email.";
    }
    return null;
  })();

  const facultyMobileError = (() => {
    const val = form.faculty.mobile.trim();
    const digits = form.faculty.mobile.replace(/\D/g, "");
    if ((s2Attempted || touched.facultyMobile) && !val)
      return "Please enter your mobile number.";
    if (val && digits.length < 10) {
      return `Please enter a valid 10-digit mobile number (currently ${digits.length}/10 digits).`;
    }
    return null;
  })();

  // Step 3 validation
  const s3Attempted = !!attemptedNext[3];
  const expectedMembersError =
    (s3Attempted || touched.expectedMembers) && !form.expectedMembers
      ? "Please select expected initial members."
      : null;

  const initiativePlanError =
    (s3Attempted || touched.initiativePlan) && !form.initiativePlan.trim()
      ? "Please share your initiative and implementation plan to proceed."
      : null;

  const agreeError =
    s3Attempted && !form.agree
      ? "You must agree to the club deliverables commitment to proceed."
      : null;

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setNotice(null);

      let logoBase64: string | null = null;
      let logoName: string | null = null;
      if (form.logoFile) {
        logoName = form.logoFile.name;
        logoBase64 = await new Promise<string | null>((resolve) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve(typeof reader.result === "string" ? reader.result : null);
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(form.logoFile as File);
        });
      }

      const payload: AmbassadorPayload = {
        universityName: form.universityName,
        department: form.department,
        city: form.city === "Other" ? form.customCity || "Other" : form.city,
        state: form.state,
        universityType: form.universityType,
        role: form.role,
        studentName: form.role === "student" ? form.student.name : "",
        studentYear: form.role === "student" ? form.student.year : "",
        studentEmail: form.role === "student" ? form.student.email : "",
        studentWhatsapp: form.role === "student" ? form.student.whatsapp : "",
        studentProfile: form.role === "student" ? form.student.profile : "",
        studentMotivation: form.role === "student" ? form.student.motivation : "",
        facultyName: form.role === "faculty" ? form.faculty.name : "",
        facultyDesignation:
          form.role === "faculty" ? form.faculty.designation : "",
        facultyDepartment:
          form.role === "faculty" ? form.faculty.department : "",
        facultyEmail: form.role === "faculty" ? form.faculty.email : "",
        facultyMobile: form.role === "faculty" ? form.faculty.mobile : "",
        expectedMembers: form.expectedMembers,
        deliverables: form.deliverables.join(", "),
        initiatives: form.initiatives.join(", "),
        initiativePlan: form.initiativePlan,
        logoBase64,
        logoName,
      };

      const result = await submitAmbassadorForm(payload);
      if (result && result.status === "success") {
        setSubmitted(true);
      } else {
        setNotice({
          type: "error",
          text:
            result?.message ||
            "Failed to submit application. Please try again.",
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
      setNotice({
        type: "error",
        text: "An error occurred during submission. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleDeliverable = (item: string) =>
    setForm((f) => ({
      ...f,
      deliverables: f.deliverables.includes(item)
        ? f.deliverables.filter((d) => d !== item)
        : [...f.deliverables, item],
    }));

  const toggleInitiative = (title: string, mandatory?: boolean) => {
    if (mandatory) return;
    setForm((f) => ({
      ...f,
      initiatives: f.initiatives.includes(title)
        ? f.initiatives.filter((i) => i !== title)
        : [...f.initiatives, title],
    }));
  };

  const canProceed = () => {
    if (step === 0) {
      const hasCity =
        form.city === "Other"
          ? !!form.customCity?.trim()
          : !!form.city?.trim();
      return (
        !!form.universityName?.trim() &&
        !!form.department?.trim() &&
        !!form.state &&
        hasCity &&
        !!form.universityType
      );
    }
    if (step === 1) return !!form.role;
    if (step === 2) {
      if (form.role === "student") {
        const validEmail = emailRegex.test(form.student.email.trim());
        const validWhatsapp =
          form.student.whatsapp.replace(/\D/g, "").length >= 10;
        const validMotivation = form.student.motivation.trim().length >= 50;
        return (
          !!form.student.name.trim() &&
          !!form.student.year &&
          validEmail &&
          validWhatsapp &&
          validMotivation
        );
      }
      if (form.role === "faculty") {
        const validEmail =
          emailRegex.test(form.faculty.email.trim()) &&
          !isFreeEmail(form.faculty.email.trim());
        const validMobile =
          form.faculty.mobile.replace(/\D/g, "").length >= 10;
        return (
          !!form.faculty.name.trim() &&
          !!form.faculty.designation.trim() &&
          !!form.faculty.department.trim() &&
          validEmail &&
          validMobile
        );
      }
      return false;
    }
    if (step === 3) {
      return (
        !!form.expectedMembers &&
        !!form.agree &&
        !!form.initiativePlan?.trim()
      );
    }
    return true;
  };

  const next = () => {
    if (!canProceed()) {
      setAttemptedNext((prev) => ({ ...prev, [step]: true }));
      setNotice({
        type: "warn",
        text: "Please complete all required fields according to their conditions to proceed.",
      });
      return;
    }
    setNotice(null);
    setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
  };

  const back = () => {
    setNotice(null);
    if (step === 0) handleClose();
    else setStep((s) => s - 1);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-[520px] px-4 py-12 sm:py-20">
        <div className="text-center rounded-[8px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#07080c] shadow-[0_20px_55px_rgba(19,19,20,0.08)] dark:shadow-[0_24px_65px_rgba(0,0,0,0.65)] p-8 sm:p-10">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E22B35]/10 text-[#E22B35] mb-6">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
            Application Received
          </p>
          <h2
            className="text-2xl sm:text-3xl font-black tracking-[-0.02em] text-[#131314] dark:text-white mb-4"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Application Submitted!
          </h2>
          <p className="text-sm leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6] mb-8">
            Thank you for applying to establish an MST Blockchain Club at your
            university. Our team will review your application and reach out on
            your provided contact within{" "}
            <strong className="text-[#131314] dark:text-white">48 hours</strong>.
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 rounded-[6px] bg-[#E22B35] hover:bg-[#c8232c] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              ← Back to Ambassador Program
            </button>
            <button
              type="button"
              onClick={() => {
                setForm(initialFormState());
                setStep(0);
                setAttemptedNext({});
                setTouched({});
                setNotice(null);
                setSubmitted(false);
              }}
              className="w-full py-3 rounded-[6px] border border-black/15 dark:border-white/15 text-[#4B5563] dark:text-[#C6CCCD] hover:border-[#E22B35] hover:text-[#131314] dark:hover:text-white font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button
        type="button"
        onClick={handleClose}
        className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#9AA3A6] hover:text-[#E22B35] dark:hover:text-[#FF3842] mb-8 inline-flex items-center gap-2 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Ambassador Program
      </button>

      <div className="text-center mb-10">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E22B35]">
          🏛️ Official Club Registration
        </span>
        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] text-[#131314] dark:text-white mt-3 leading-[1.06]"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          MST Blockchain Club
          <br />
          <span className="text-[#E22B35]">University Form</span>
        </h1>
        <p className="text-[#4B5563] dark:text-[#C6CCCD] text-sm sm:text-[15.5px] leading-[1.6] mt-4 max-w-[580px] mx-auto">
          Register your university to establish an official MST Blockchain Club
          (MBC). One club per university. Applications reviewed within{" "}
          <strong className="text-[#131314] dark:text-white">48 hours</strong>.
        </p>
      </div>

      <div className="bg-white dark:bg-[#07080c] rounded-[8px] shadow-[0_20px_55px_rgba(19,19,20,0.06)] dark:shadow-[0_24px_65px_rgba(0,0,0,0.65)] border border-black/10 dark:border-white/10 p-6 sm:p-10 w-full overflow-hidden">
        <StepDots step={step} />

        {notice && (
          <div
            role="alert"
            className={`mb-6 flex items-center gap-2.5 rounded-[4px] border px-4 py-3 text-xs font-medium ${
              notice.type === "error" || notice.type === "warn"
                ? "border-[#E22B35]/40 bg-[#E22B35]/10 text-[#E22B35] dark:text-[#FF6B73]"
                : "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
            }`}
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{notice.text}</span>
          </div>
        )}

        {/* STEP 0 — College Info */}
        {step === 0 && (
          <div className="space-y-5">
            <div>
              <FieldLabel required>University Name</FieldLabel>
              <input
                className={getInputClass(!!universityNameError)}
                value={form.universityName}
                onChange={(e) => {
                  update({ universityName: e.target.value });
                  markTouched("universityName");
                }}
                onBlur={() => markTouched("universityName")}
                placeholder="Enter your university name"
              />
              <FieldAlert>{universityNameError}</FieldAlert>
            </div>
            <div>
              <FieldLabel required>Major / Department Name</FieldLabel>
              <input
                className={getInputClass(!!departmentError)}
                value={form.department}
                onChange={(e) => {
                  update({ department: e.target.value });
                  markTouched("department");
                }}
                onBlur={() => markTouched("department")}
                placeholder="e.g. Computer Science"
              />
              <FieldAlert>{departmentError}</FieldAlert>
            </div>
            <div className="grid sm:grid-cols-2 gap-5 w-full">
              <div className="w-full min-w-0">
                <FieldLabel required>State</FieldLabel>
                <div className="relative w-full min-w-0">
                  <select
                    className={`${getInputClass(!!stateError)} appearance-none pr-10 cursor-pointer max-w-full truncate ${
                      form.state
                        ? "text-[#131314] dark:text-white"
                        : "text-[#6B7280] dark:text-[#8E94A0]"
                    }`}
                    value={form.state}
                    onChange={(e) => {
                      update({ state: e.target.value, city: "", customCity: "" });
                      markTouched("state");
                    }}
                    onBlur={() => markTouched("state")}
                  >
                    <option value="" className={selectOptionClass}>
                      Select State
                    </option>
                    {STATES.map((s) => (
                      <option key={s} value={s} className={selectOptionClass}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] dark:text-[#9AA3A6] pointer-events-none" />
                </div>
                <FieldAlert>{stateError}</FieldAlert>
              </div>
              <div className="w-full min-w-0">
                <FieldLabel required>University City</FieldLabel>
                {form.state && STATE_CITIES[form.state] ? (
                  <div className="w-full min-w-0">
                    <div className="relative w-full min-w-0">
                      <select
                        className={`${getInputClass(!!cityError)} appearance-none pr-10 cursor-pointer max-w-full truncate ${
                          form.city
                            ? "text-[#131314] dark:text-white"
                            : "text-[#6B7280] dark:text-[#8E94A0]"
                        }`}
                        value={form.city}
                        onChange={(e) => {
                          update({ city: e.target.value });
                          markTouched("city");
                        }}
                        onBlur={() => markTouched("city")}
                      >
                        <option value="" className={selectOptionClass}>
                          Select City
                        </option>
                        {STATE_CITIES[form.state].map((c) => (
                          <option key={c} value={c} className={selectOptionClass}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] dark:text-[#9AA3A6] pointer-events-none" />
                    </div>
                    {form.city === "Other" && (
                      <input
                        className={`${getInputClass(!!customCityError)} mt-2 w-full`}
                        value={form.customCity || ""}
                        onChange={(e) => {
                          update({ customCity: e.target.value });
                          markTouched("customCity");
                        }}
                        onBlur={() => markTouched("customCity")}
                        placeholder="Enter City Name"
                      />
                    )}
                  </div>
                ) : (
                  <input
                    className={`${getInputClass(!!cityError)} w-full disabled:opacity-50 disabled:cursor-not-allowed`}
                    value={form.city}
                    onChange={(e) => {
                      update({ city: e.target.value });
                      markTouched("city");
                    }}
                    onBlur={() => markTouched("city")}
                    placeholder={
                      form.state ? "Enter University City" : "Select State first"
                    }
                    disabled={!form.state}
                  />
                )}
                <FieldAlert>{cityError || customCityError}</FieldAlert>
              </div>
            </div>
            <div>
              <FieldLabel required>University Type</FieldLabel>
              <div className="relative w-full min-w-0">
                <select
                  className={`${getInputClass(!!universityTypeError)} appearance-none pr-10 cursor-pointer ${
                    form.universityType
                      ? "text-[#131314] dark:text-white"
                      : "text-[#6B7280] dark:text-[#8E94A0]"
                  }`}
                  value={form.universityType}
                  onChange={(e) => {
                    update({ universityType: e.target.value });
                    markTouched("universityType");
                  }}
                  onBlur={() => markTouched("universityType")}
                >
                  <option value="" className={selectOptionClass}>
                    Select Type
                  </option>
                  {UNIVERSITY_TYPES.map((t) => (
                    <option key={t} value={t} className={selectOptionClass}>
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] dark:text-[#9AA3A6] pointer-events-none" />
              </div>
              <FieldAlert>{universityTypeError}</FieldAlert>
            </div>
            <div>
              <FieldLabel>University Logo</FieldLabel>
              <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-black/15 dark:border-white/15 rounded-[6px] py-8 cursor-pointer hover:border-[#E22B35]/60 transition-colors bg-[#F8F8F7]/60 dark:bg-white/[0.02]">
                <UploadCloud className="w-6 h-6 text-[#6B7280] dark:text-[#9AA3A6]" />
                <span className="text-xs text-[#4B5563] dark:text-[#C6CCCD] font-medium">
                  {form.logoFile
                    ? form.logoFile.name
                    : "Click to upload or drag & drop"}
                </span>
                <span className="font-mono text-[10px] text-[#6B7280] dark:text-[#8E94A0]">
                  High-resolution PNG or SVG preferred · Max 10MB
                </span>
                <input
                  type="file"
                  accept=".png,.svg"
                  className="hidden"
                  onChange={(e) =>
                    update({ logoFile: e.target.files?.[0] || null })
                  }
                />
              </label>
            </div>
          </div>
        )}

        {/* STEP 1 — Role */}
        {step === 1 && (
          <div>
            <p className="text-sm text-[#4B5563] dark:text-[#C6CCCD] mb-6">
              Are you a student applying as club lead, or a faculty advisor?
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {(
                [
                  {
                    key: "student",
                    emoji: "🎓",
                    title: "Student",
                    desc: "Undergraduate, postgraduate, or PhD student applying as the official club lead",
                  },
                  {
                    key: "faculty",
                    emoji: "🧑‍🏫",
                    title: "Faculty / Advisor",
                    desc: "Professor or faculty member registering as the official institutional advisor",
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    update({ role: opt.key });
                    markTouched("role");
                  }}
                  className={`text-left p-6 rounded-[6px] border transition-all cursor-pointer ${
                    form.role === opt.key
                      ? "border-[#E22B35] bg-[#E22B35]/[0.06] dark:bg-[#E22B35]/10"
                      : roleError
                      ? "border-[#E22B35]/50 hover:border-[#E22B35]"
                      : "border-black/15 dark:border-white/15 hover:border-[#E22B35]/60 bg-[#F8F8F7]/50 dark:bg-white/[0.02]"
                  }`}
                >
                  <div className="text-3xl mb-3">{opt.emoji}</div>
                  <h4
                    className="font-bold text-[#131314] dark:text-white mb-1"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {opt.title}
                  </h4>
                  <p className="text-xs leading-[1.55] text-[#4B5563] dark:text-[#9AA3A6]">
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
            <FieldAlert>{roleError}</FieldAlert>
          </div>
        )}

        {/* STEP 2 — Details (Student) */}
        {step === 2 && form.role === "student" && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <FieldLabel required>Full Name</FieldLabel>
                <input
                  className={getInputClass(!!studentNameError)}
                  value={form.student.name}
                  onChange={(e) => {
                    updateStudent({ name: e.target.value });
                    markTouched("studentName");
                  }}
                  onBlur={() => markTouched("studentName")}
                  placeholder="Enter your full name"
                />
                <FieldAlert>{studentNameError}</FieldAlert>
              </div>
              <div>
                <FieldLabel required>Year / Semester</FieldLabel>
                <div className="relative w-full min-w-0">
                  <select
                    className={`${getInputClass(!!studentYearError)} appearance-none pr-10 cursor-pointer ${
                      form.student.year
                        ? "text-[#131314] dark:text-white"
                        : "text-[#6B7280] dark:text-[#8E94A0]"
                    }`}
                    value={form.student.year}
                    onChange={(e) => {
                      updateStudent({ year: e.target.value });
                      markTouched("studentYear");
                    }}
                    onBlur={() => markTouched("studentYear")}
                  >
                    <option value="" className={selectOptionClass}>
                      Select year / semester
                    </option>
                    {[
                      "1st Year",
                      "2nd Year",
                      "3rd Year",
                      "4th Year",
                      "Postgraduate",
                      "PhD",
                    ].map((y) => (
                      <option key={y} value={y} className={selectOptionClass}>
                        {y}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] dark:text-[#9AA3A6] pointer-events-none" />
                </div>
                <FieldAlert>{studentYearError}</FieldAlert>
              </div>
            </div>
            <div>
              <FieldLabel required>Email Address</FieldLabel>
              <input
                type="email"
                className={getInputClass(!!studentEmailError)}
                value={form.student.email}
                onChange={(e) => {
                  updateStudent({ email: e.target.value });
                  markTouched("studentEmail");
                }}
                onBlur={() => markTouched("studentEmail")}
                placeholder="Enter your email address"
              />
              <FieldAlert>{studentEmailError}</FieldAlert>
            </div>
            <div>
              <FieldLabel required>WhatsApp Number</FieldLabel>
              <input
                className={getInputClass(!!studentWhatsappError)}
                value={form.student.whatsapp}
                onChange={(e) => {
                  updateStudent({ whatsapp: e.target.value });
                  markTouched("studentWhatsapp");
                }}
                onBlur={() => markTouched("studentWhatsapp")}
                placeholder="Enter your WhatsApp number"
              />
              <FieldAlert>{studentWhatsappError}</FieldAlert>
            </div>
            <div>
              <FieldLabel>GitHub / LinkedIn / Web3 Profile</FieldLabel>
              <input
                className={getInputClass(false)}
                value={form.student.profile}
                onChange={(e) => updateStudent({ profile: e.target.value })}
                placeholder="Optional — helps us understand your background"
              />
            </div>
            <div>
              <FieldLabel required>
                Why do you want to lead MBC at your university?
              </FieldLabel>
              <textarea
                rows={4}
                className={getInputClass(!!studentMotivationError)}
                value={form.student.motivation}
                onChange={(e) => {
                  updateStudent({ motivation: e.target.value });
                  markTouched("studentMotivation");
                }}
                onBlur={() => markTouched("studentMotivation")}
                placeholder="Please share your motivation (minimum 50 characters)"
              />
              {studentMotivationError ? (
                <FieldAlert>{studentMotivationError}</FieldAlert>
              ) : studentMotivationSuccess ? (
                <FieldAlert type="success">{studentMotivationSuccess}</FieldAlert>
              ) : null}
            </div>
          </div>
        )}

        {/* STEP 2 — Details (Faculty) */}
        {step === 2 && form.role === "faculty" && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <FieldLabel required>Full Name</FieldLabel>
                <input
                  className={getInputClass(!!facultyNameError)}
                  value={form.faculty.name}
                  onChange={(e) => {
                    updateFaculty({ name: e.target.value });
                    markTouched("facultyName");
                  }}
                  onBlur={() => markTouched("facultyName")}
                  placeholder="Enter your full name"
                />
                <FieldAlert>{facultyNameError}</FieldAlert>
              </div>
              <div>
                <FieldLabel required>Designation</FieldLabel>
                <input
                  className={getInputClass(!!facultyDesignationError)}
                  value={form.faculty.designation}
                  onChange={(e) => {
                    updateFaculty({ designation: e.target.value });
                    markTouched("facultyDesignation");
                  }}
                  onBlur={() => markTouched("facultyDesignation")}
                  placeholder="e.g. Professor / Head of Department"
                />
                <FieldAlert>{facultyDesignationError}</FieldAlert>
              </div>
            </div>
            <div>
              <FieldLabel required>Department</FieldLabel>
              <input
                className={getInputClass(!!facultyDepartmentError)}
                value={form.faculty.department}
                onChange={(e) => {
                  updateFaculty({ department: e.target.value });
                  markTouched("facultyDepartment");
                }}
                onBlur={() => markTouched("facultyDepartment")}
                placeholder="e.g. Computer Science & Engineering"
              />
              <FieldAlert>{facultyDepartmentError}</FieldAlert>
            </div>
            <div>
              <FieldLabel required>Official Institutional Email</FieldLabel>
              <input
                type="email"
                className={getInputClass(!!facultyEmailError)}
                value={form.faculty.email}
                onChange={(e) => {
                  updateFaculty({ email: e.target.value });
                  markTouched("facultyEmail");
                }}
                onBlur={() => markTouched("facultyEmail")}
                placeholder="e.g. name@university.edu"
              />
              <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-2">
                ⚠️ Personal emails (Gmail, Yahoo, Outlook, etc.) will not be
                accepted. The domain must match your university&apos;s official
                domain.
              </p>
              <FieldAlert>{facultyEmailError}</FieldAlert>
            </div>
            <div>
              <FieldLabel required>Mobile Number</FieldLabel>
              <input
                className={getInputClass(!!facultyMobileError)}
                value={form.faculty.mobile}
                onChange={(e) => {
                  updateFaculty({ mobile: e.target.value });
                  markTouched("facultyMobile");
                }}
                onBlur={() => markTouched("facultyMobile")}
                placeholder="Enter your mobile number"
              />
              <FieldAlert>{facultyMobileError}</FieldAlert>
            </div>
          </div>
        )}

        {/* STEP 3 — Deliverables */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <FieldLabel required>Expected Initial Members</FieldLabel>
              <div className="relative w-full min-w-0">
                <select
                  className={`${getInputClass(!!expectedMembersError)} appearance-none pr-10 cursor-pointer ${
                    form.expectedMembers
                      ? "text-[#131314] dark:text-white"
                      : "text-[#6B7280] dark:text-[#8E94A0]"
                  }`}
                  value={form.expectedMembers}
                  onChange={(e) => {
                    update({ expectedMembers: e.target.value });
                    markTouched("expectedMembers");
                  }}
                  onBlur={() => markTouched("expectedMembers")}
                >
                  <option value="" className={selectOptionClass}>
                    Select range
                  </option>
                  {[
                    "10–20 Members",
                    "21–50 Members",
                    "51–100 Members",
                    "100+ Members",
                  ].map((m) => (
                    <option key={m} value={m} className={selectOptionClass}>
                      {m}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] dark:text-[#9AA3A6] pointer-events-none" />
              </div>
              <FieldAlert>{expectedMembersError}</FieldAlert>
            </div>

            <div>
              <FieldLabel required>Club Deliverables</FieldLabel>
              <div className="grid sm:grid-cols-2 gap-3">
                {DELIVERABLES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => toggleDeliverable(d)}
                    className={`text-left px-4 py-3 rounded-[4px] border text-xs font-medium transition-all cursor-pointer ${
                      form.deliverables.includes(d)
                        ? "border-[#E22B35] bg-[#E22B35]/10 text-[#E22B35] dark:text-white"
                        : "border-black/15 dark:border-white/15 text-[#4B5563] dark:text-[#C6CCCD] hover:border-[#E22B35]/50"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <FieldLabel required>
                Institutional Blockchain Initiatives
              </FieldLabel>
              <p className="text-[11.5px] text-[#6B7280] dark:text-[#9AA3A6] mb-3">
                MST Blockchain Club is mandatory — all others are optional
                add-ons.
              </p>
              <div className="space-y-3">
                {INITIATIVES.map((init) => {
                  const selected = form.initiatives.includes(init.title);
                  return (
                    <button
                      key={init.title}
                      type="button"
                      onClick={() =>
                        toggleInitiative(init.title, init.mandatory)
                      }
                      className={`w-full flex items-start gap-4 text-left p-4 rounded-[6px] border transition-all ${
                        selected
                          ? "border-[#E22B35] bg-[#E22B35]/[0.06] dark:bg-[#E22B35]/10"
                          : "border-black/15 dark:border-white/15"
                      } ${
                        init.mandatory
                          ? "cursor-not-allowed opacity-90"
                          : "hover:border-[#E22B35]/50 cursor-pointer"
                      }`}
                    >
                      <span className="text-xl">{init.emoji}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h5 className="font-bold text-xs text-[#131314] dark:text-white">
                            {init.title}
                          </h5>
                          {init.mandatory && (
                            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#E22B35] bg-[#E22B35]/15 px-2 py-0.5 rounded-full">
                              Mandatory
                            </span>
                          )}
                          {selected && !init.mandatory && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#E22B35]" />
                          )}
                        </div>
                        <p className="text-[11.5px] leading-[1.5] text-[#4B5563] dark:text-[#9AA3A6] mt-1">
                          {init.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <FieldLabel required>
                Initiative / Implementation Plan
              </FieldLabel>
              <textarea
                rows={4}
                className={getInputClass(!!initiativePlanError)}
                value={form.initiativePlan}
                onChange={(e) => {
                  update({ initiativePlan: e.target.value });
                  markTouched("initiativePlan");
                }}
                onBlur={() => markTouched("initiativePlan")}
                placeholder="Please share your initiative and implementation vision"
              />
              <FieldAlert>{initiativePlanError}</FieldAlert>
            </div>

            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(e) => {
                    update({ agree: e.target.checked });
                    markTouched("agree");
                  }}
                  className="mt-1 accent-[#E22B35] w-4 h-4 shrink-0"
                />
                <span className="text-xs leading-[1.5] text-[#4B5563] dark:text-[#9AA3A6]">
                  I agree to all the above deliverables — by checking this, I
                  commit to fulfilling these deliverables as an official MST
                  Blockchain Club lead.
                </span>
              </label>
              <FieldAlert>{agreeError}</FieldAlert>
            </div>
          </div>
        )}

        {/* STEP 4 — Review & Submit */}
        {step === 4 && (
          <div className="space-y-5">
            <div className="rounded-[6px] border border-black/10 dark:border-white/10 bg-[#F8F8F7]/60 dark:bg-white/[0.02] p-5 sm:p-6">
              <h5 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#E22B35] mb-4">
                🏛️ University Information
              </h5>
              <dl className="grid sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">
                    University
                  </dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {form.universityName || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">
                    Department
                  </dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {form.department || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">City</dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {(form.city === "Other" ? form.customCity : form.city) ||
                      "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">State</dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {form.state || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">
                    University Type
                  </dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {form.universityType || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">Logo</dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {form.logoFile?.name || "Not uploaded"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[6px] border border-black/10 dark:border-white/10 bg-[#F8F8F7]/60 dark:bg-white/[0.02] p-5 sm:p-6">
              <h5 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#E22B35] mb-4">
                👤 Applicant Details
              </h5>
              <dl className="grid sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">Role</dt>
                  <dd className="font-semibold text-[#131314] dark:text-white capitalize mt-0.5">
                    {form.role || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">Name</dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {(form.role === "student"
                      ? form.student.name
                      : form.faculty.name) || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">Email</dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {(form.role === "student"
                      ? form.student.email
                      : form.faculty.email) || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">
                    Contact
                  </dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {(form.role === "student"
                      ? form.student.whatsapp
                      : form.faculty.mobile) || "—"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[6px] border border-black/10 dark:border-white/10 bg-[#F8F8F7]/60 dark:bg-white/[0.02] p-5 sm:p-6">
              <h5 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#E22B35] mb-4">
                🏆 Club Plans
              </h5>
              <dl className="grid sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">
                    Expected Members
                  </dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {form.expectedMembers || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B7280] dark:text-[#9AA3A6]">
                    Deliverables Selected
                  </dt>
                  <dd className="font-semibold text-[#131314] dark:text-white mt-0.5">
                    {form.deliverables.length || 0}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[6px] border border-black/10 dark:border-white/10 bg-[#F8F8F7]/60 dark:bg-white/[0.02] p-5 sm:p-6">
              <h5 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#E22B35] mb-4">
                ✅ Club Commitments
              </h5>
              <div className="flex flex-wrap gap-2">
                {form.deliverables.length === 0 ? (
                  <span className="text-xs text-[#6B7280] dark:text-[#9AA3A6]">
                    None selected
                  </span>
                ) : (
                  form.deliverables.map((d) => (
                    <span
                      key={d}
                      className="px-3 py-1 rounded-full bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 text-[11px] font-medium text-[#4B5563] dark:text-[#C6CCCD]"
                    >
                      {d}
                    </span>
                  ))
                )}
              </div>
            </div>

            <p className="text-center text-[11.5px] text-[#6B7280] dark:text-[#9AA3A6]">
              Envisioning a Bharat powered by MST — by submitting, you confirm
              all information is accurate and agree to MST Blockchain Club&apos;s
              operational standards.
            </p>
          </div>
        )}

        <div className="flex items-center justify-between mt-10 pt-6 border-t border-black/10 dark:border-white/10">
          <button
            type="button"
            onClick={back}
            disabled={loading}
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#6B7280] dark:text-[#9AA3A6] hover:text-[#131314] dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Back
          </button>

          {step < STEP_LABELS.length - 1 ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-[6px] bg-[#E22B35] hover:bg-[#c8232c] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-[6px] bg-[#E22B35] hover:bg-[#c8232c] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Rocket className="w-3.5 h-3.5" />
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

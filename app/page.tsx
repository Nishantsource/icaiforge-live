"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, CheckCircle2, Sparkles, Download, BookOpen,
  Loader2, ShieldCheck, Lock, Phone, Crown, LogOut, CreditCard,
  History, BrainCircuit, FolderOpen, X, Eye, EyeOff, Trash2, Clock,
  Send, ArrowRight, ChevronDown, Tag, FileCheck2
} from "lucide-react";
import { jsPDF } from "jspdf";
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
import { validateIndianMobile } from "@/lib/validators";
import { CA_INTER_NOTES, CaInterNoteChapter } from "@/lib/caInterNotes";

const firebaseConfig = {
  apiKey: "AIzaSyA9z6MAVJFu-pDw2SANBwaDmXLRFOx6GMA",
  authDomain: "icai-1a6b1.firebaseapp.com",
  projectId: "icai-1a6b1",
  storageBucket: "icai-1a6b1.firebasestorage.app",
  messagingSenderId: "178484119949",
  appId: "1:178484119949:web:1199864eb6c7c8b411d5c4",
  measurementId: "G-GHXYTM5SD2"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// STRICT OWNER WHITELIST (Only your verified Gmail & Telegram ID)
const ADMIN_EMAILS = ["nishantkumar35830@gmail.com"];
const ADMIN_TELEGRAM_IDS = ["8820731972"];

const MAX_FREE_TOPICS = 2;
const RAZORPAY_LINK = "https://rzp.io/rzp/CHVO76LB";
const RZP_SECRET_PARAM = "rzp_verified=ICAI_PRO_9942_UNLOCK";

const ICAI_SYLLABUS: Record<string, Record<string, string[]>> = {
  "CA Foundation": {
    "Paper 1: Accounting": ["Accounting Process", "Bank Reconciliation Statement", "Inventories", "Depreciation and Amortisation", "Bills of Exchange", "Final Accounts of Sole Proprietors", "Partnership Accounts", "Company Accounts"],
    "Paper 2: Business Laws": ["Indian Regulatory Framework", "The Indian Contract Act, 1872", "The Sale of Goods Act, 1930", "The Indian Partnership Act, 1932", "The Limited Liability Partnership Act, 2008", "The Companies Act, 2013"],
    "Paper 3: Quantitative Aptitude": ["Ratio and Proportion, Indices, Logarithms", "Equations", "Time Value of Money", "Permutations and Combinations", "Sequence and Series", "Statistical Description of Data", "Measures of Central Tendency and Dispersion", "Probability", "Theoretical Distributions"],
    "Paper 4: Business Economics": ["Nature and Scope of Business Economics", "Theory of Demand and Supply", "Theory of Production and Cost", "Price Determination in Different Markets", "Business Cycles", "Determination of National Income", "Public Finance", "Money Market", "International Trade"],
  },
  "CA Intermediate": {
    "Paper 1: Advanced Accounting": ["Accounting Standards (AS)", "Framework for Preparation and Presentation of Financial Statements", "Internal Reconstruction", "Amalgamation of Companies", "Consolidated Financial Statements", "Cash Flow Statements", "Buy Back of Securities", "Branch Accounting"],
    "Paper 2: Corporate and Other Laws": ["Preliminary & Incorporation of Company", "Prospectus and Allotment of Securities", "Share Capital and Debentures", "Acceptance of Deposits", "Registration of Charges", "Management and Administration", "Declaration and Payment of Dividend", "Accounts of Companies", "Audit and Auditors", "The General Clauses Act, 1897", "Interpretation of Statutes", "FEMA, 1999"],
    "Paper 3: Taxation (DT & IDT)": ["Basic Concepts & Residential Status", "Salaries", "Income from House Property", "Profits and Gains of Business or Profession (PGBP)", "Capital Gains", "Income from Other Sources", "Clubbing & Set Off of Losses", "Deductions from Gross Total Income", "GST Supply & Charge", "Input Tax Credit (ITC)", "Time, Place & Value of Supply", "Registration & Tax Invoice"],
    "Paper 4: Cost and Management Accounting": ["Material Cost", "Employee Cost and Direct Expenses", "Overheads: Absorption Costing Method", "Activity Based Costing (ABC)", "Cost Sheet", "Unit & Batch Costing", "Job & Contract Costing", "Process & Operation Costing", "Joint Products and By Products", "Service Costing", "Standard Costing", "Marginal Costing", "Budget and Budgetary Control"],
    "Paper 5: Auditing and Ethics": ["Nature, Objective and Scope of Audit", "Audit Strategy, Audit Planning and Audit Programme", "Risk Assessment and Internal Control", "Audit Evidence", "Audit of Items of Financial Statements", "Audit Documentation", "Completion and Review", "Audit Report", "Special Features of Audit of Different Types of Entities", "Audit of Banks", "Ethics and Terms of Audit Engagements"],
    "Paper 6: Financial Management & Strategic Management": ["Scope and Objectives of Financial Management", "Types of Financing", "Financial Analysis and Planning – Ratio Analysis", "Cost of Capital", "Financing Decisions – Capital Structure", "Financing Decisions – Leverages", "Investment Decisions (Capital Budgeting)", "Dividend Decisions", "Management of Working Capital", "Strategic Analysis: External & Internal Environment", "Strategic Choices & Implementation"],
  },
  "CA Final": {
    "Paper 1: Financial Reporting": ["Ind AS on Presentation of Items of Financial Statements", "Ind AS 115 Revenue from Contracts with Customers", "Ind AS 116 Leases", "Ind AS 109 Financial Instruments", "Ind AS 103 Business Combinations", "Ind AS 110 Consolidated Financial Statements", "Ind AS 36 Impairment of Assets", "Ind AS 19 Employee Benefits"],
    "Paper 2: Advanced Financial Management (AFM)": ["Financial Policy and Corporate Strategy", "Risk Management", "Advanced Capital Budgeting Decisions", "Security Analysis & Valuation", "Portfolio Management", "Securitization", "Mutual Funds", "Derivatives Analysis and Valuation", "Foreign Exchange Exposure and Risk Management", "International Financial Management", "Interest Rate Risk Management", "Mergers, Acquisitions and Corporate Restructuring"],
    "Paper 3: Advanced Auditing, Assurance and Professional Ethics": ["Quality Control (SQC 1, SA 220)", "General Auditing Principles and Auditors Responsibilities", "Audit Planning, Strategy and Execution", "Materiality, Risk Assessment and Internal Control", "Audit Evidence & Related Parties", "Completion and Review", "Reporting (SA 700, 701, 705, 706)", "Specialised Areas & Audit of Banks/NBFCs", "Group Audits", "Due Diligence, Investigation and Forensic Accounting", "Professional Ethics & Liabilities of Auditors"],
    "Paper 4: Direct Tax Laws & International Taxation": ["Profits and Gains of Business or Profession (PGBP)", "Capital Gains & Assessment of Various Entities", "Charitable & Religious Trusts", "TDS, TCS and Advance Tax", "Assessment Procedure & Appeals", "Transfer Pricing", "Non-Resident Taxation", "Double Taxation Relief (DTAA)"],
    "Paper 5: Indirect Tax Laws (GST & Customs)": ["Supply under GST & Charge of GST", "Place of Supply", "Time and Value of Supply", "Input Tax Credit (ITC)", "Registration, Tax Invoice & Returns", "Refunds & Demands and Recovery", "Offences, Penalties & Appeals", "Customs Duty Valuation & Baggage"],
  },
};

const CA_INTER_PAPERS_LIST = [
  "ALL",
  "Paper 1: Advanced Accounting",
  "Paper 2: Corporate and Other Laws",
  "Paper 3: Taxation (DT & IDT)",
  "Paper 4: Cost and Management Accounting",
  "Paper 5: Auditing and Ethics",
  "Paper 6: Financial Management & Strategic Management",
];

interface SavedBankItem {
  id: string;
  createdAt: string;
  level: string;
  subject: string;
  topic: string;
  mode: "PYQ" | "REVISION";
  scopeMode?: "TOPIC_ONLY" | "MIXED_EXAM";
  targetMarks?: string;
  downloaded: boolean;
  data: any;
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  telegramId?: string;
  downloadedTopicIds: string[];
  isPro: boolean;
  hasNotesAccess: boolean;
  isAdmin?: boolean;
}

function getOrCreateDeviceId(): string {
  if (typeof window === "undefined") return "server_device";
  let devId = localStorage.getItem("icaiforge_hardware_id");
  if (!devId) {
    const rawSig = [
      navigator.userAgent,
      navigator.language,
      screen.width,
      screen.height,
      screen.colorDepth,
      Intl.DateTimeFormat().resolvedOptions().timeZone,
    ].join("|");
    let hash = 0;
    for (let i = 0; i < rawSig.length; i++) {
      hash = (hash << 5) - hash + rawSig.charCodeAt(i);
      hash |= 0;
    }
    devId = `dev_${Math.abs(hash)}_${Date.now().toString(36)}`;
    localStorage.setItem("icaiforge_hardware_id", devId);
    document.cookie = `icaiforge_hw=${devId}; path=/; max-age=31536000; SameSite=Lax`;
  }
  return devId;
}

function isInsideTelegramWebView(): boolean {
  if (typeof window === "undefined") return false;
  const tg = (window as any)?.Telegram?.WebApp;
  return Boolean(tg?.initData && tg.initData.length > 0) || /Telegram/i.test(navigator.userAgent);
}

function renderHighlightedKeywords(text: string) {
  const parts = String(text || "").split(/(\[\[.*?\]\])/g);
  return parts.map((part, i) => {
    if (part.startsWith("[[") && part.endsWith("]]")) {
      const keyword = part.slice(2, -2);
      return (
        <span
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-300 font-bold"
        >
          {keyword}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function AdsterraBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = bannerRef.current;
    if (!container) return;
    container.innerHTML = "";

    const configScript = document.createElement("script");
    configScript.type = "text/javascript";
    configScript.innerHTML = `
      atOptions = {
        'key' : '2dba8874290a19472a9d7ef78fbd01ae',
        'format' : 'iframe',
        'height' : 250,
        'width' : 300,
        'params' : {}
      };
    `;

    const invokeScript = document.createElement("script");
    invokeScript.type = "text/javascript";
    invokeScript.setAttribute("data-cfasync", "false");
    invokeScript.src = "https://bauval.org/22/2dba8874290a19472a9d7ef78fbd01ae";

    container.appendChild(configScript);
    container.appendChild(invokeScript);

    return () => {
      if (container) container.innerHTML = "";
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center justify-center my-3">
      <span className="text-[10px] uppercase tracking-widest text-gray-500 mb-1.5">Advertisement</span>
      <div
        ref={bannerRef}
        className="w-[300px] h-[250px] bg-black/80 border border-white/10 rounded-xl flex items-center justify-center overflow-hidden"
      />
    </div>
  );
}

export default function Home() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isTelegramEnv, setIsTelegramEnv] = useState(false);
  const [tgInitData, setTgInitData] = useState("");
  const [tgUserPreview, setTgUserPreview] = useState<{ id?: string; name: string; username?: string } | null>(null);

  const [phoneInput, setPhoneInput] = useState("");
  const [optionalEmailInput, setOptionalEmailInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeSection, setActiveSection] = useState<"GENERATOR" | "NOTES">("GENERATOR");
  const [selectedNotesPaper, setSelectedNotesPaper] = useState<string>("Paper 5: Auditing and Ethics");
  const [samplePreviewNote, setSamplePreviewNote] = useState<CaInterNoteChapter | null>(null);
  const [downloadingNoteSlug, setDownloadingNoteSlug] = useState<string | null>(null);
  const [notesError, setNotesError] = useState("");

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [justUnlockedBanner, setJustUnlockedBanner] = useState(false);
  const [tgBrowserNotice, setTgBrowserNotice] = useState("");
  const [clientIp, setClientIp] = useState("unknown");
  const [deviceId, setDeviceId] = useState("unknown_dev");

  const [adGateState, setAdGateState] = useState<{
    open: boolean;
    secondsLeft: number;
    bankItem: SavedBankItem | null;
    type: "Questions" | "Solutions";
  }>({ open: false, secondsLeft: 15, bankItem: null, type: "Questions" });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [savedLibrary, setSavedLibrary] = useState<SavedBankItem[]>([]);

  // Generator States
  const [level, setLevel] = useState("CA Intermediate");
  const [subject, setSubject] = useState("Paper 5: Auditing and Ethics");
  const [topic, setTopic] = useState("");
  const [scopeMode, setScopeMode] = useState<"TOPIC_ONLY" | "MIXED_EXAM">("TOPIC_ONLY");
  const [isTopicDropdownOpen, setIsTopicDropdownOpen] = useState(false);
  const [topicSearchFilter, setTopicSearchFilter] = useState("");
  const topicBoxRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<"PYQ" | "REVISION">("REVISION");
  const [targetMarks, setTargetMarks] = useState<"15" | "30" | "100">("30");
  const [loading, setLoading] = useState(false);
  const [stepText, setStepText] = useState("");
  const [activeBank, setActiveBank] = useState<SavedBankItem | null>(null);
  const [previewTab, setPreviewTab] = useState<"QUESTIONS" | "SOLUTIONS">("QUESTIONS");
  const [showAllAnswersKey, setShowAllAnswersKey] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [error, setError] = useState("");

  const activateProForUser = async (targetUser: UserProfile): Promise<UserProfile> => {
    const proUser: UserProfile = {
      ...targetUser,
      isPro: true,
      hasNotesAccess: true,
    };
    localStorage.setItem("icaiforge_session_user", JSON.stringify(proUser));
    localStorage.removeItem("icaiforge_pending_pro");
    setUser(proUser);
    setActiveSection("NOTES");
    setJustUnlockedBanner(true);

    try {
      const writes = [
        setDoc(
          doc(db, "users", proUser.email),
          {
            isPro: true,
            hasNotesAccess: true,
            phone: proUser.phone || "",
            upgradedAt: Date.now(),
          },
          { merge: true }
        ),
      ];
      if (proUser.phone) {
        writes.push(
          setDoc(
            doc(db, "claimed_phones", proUser.phone),
            { isPro: true, hasNotesAccess: true, email: proUser.email, updatedAt: Date.now() },
            { merge: true }
          )
        );
      }
      if (proUser.telegramId) {
        writes.push(
          setDoc(
            doc(db, "claimed_telegram", proUser.telegramId),
            { isPro: true, hasNotesAccess: true, email: proUser.email, updatedAt: Date.now() },
            { merge: true }
          )
        );
      }
      await Promise.all(writes);
    } catch {}

    return proUser;
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (topicBoxRef.current && !topicBoxRef.current.contains(e.target as Node)) {
        setIsTopicDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const hwId = getOrCreateDeviceId();
    setDeviceId(hwId);

    fetch("https://api.ipify.org?format=json")
      .then((res) => res.json())
      .then((data) => setClientIp(data.ip.replace(/\./g, "_")))
      .catch(() => setClientIp("unknown_ip"));

    const tg = (window as any)?.Telegram?.WebApp;
    if (tg && tg.initData && tg.initData.length > 0) {
      tg.ready();
      tg.expand();
      setIsTelegramEnv(true);
      setTgInitData(tg.initData);
      const u = tg.initDataUnsafe?.user;
      if (u) {
        setTgUserPreview({
          id: String(u.id),
          name: [u.first_name, u.last_name].filter(Boolean).join(" ") || "Telegram Aspirant",
          username: u.username,
        });
      }
    }

    let hasVerifiedRedirect = false;
    if (typeof window !== "undefined" && window.location.search.includes(RZP_SECRET_PARAM)) {
      hasVerifiedRedirect = true;
      localStorage.setItem("icaiforge_pending_pro", "true");
      window.history.replaceState({}, "", "/");
    }

    const isPendingPro =
      typeof window !== "undefined" &&
      (hasVerifiedRedirect || localStorage.getItem("icaiforge_pending_pro") === "true");

    const savedSession =
      typeof window !== "undefined"
        ? localStorage.getItem("icaiforge_session_user") || sessionStorage.getItem("icaiforge_session_user")
        : null;

    if (savedSession) {
      const parsedUser: UserProfile = JSON.parse(savedSession);
      const isOwner =
        ADMIN_EMAILS.includes((parsedUser.email || "").toLowerCase().trim()) ||
        ADMIN_TELEGRAM_IDS.includes(String(parsedUser.telegramId || "").trim());

      const baseRestored: UserProfile = isOwner
        ? { ...parsedUser, isAdmin: true, isPro: true, hasNotesAccess: true }
        : parsedUser;

      localStorage.setItem("icaiforge_session_user", JSON.stringify(baseRestored));

      if (isPendingPro) {
        activateProForUser(baseRestored);
      } else {
        setUser(baseRestored);
      }
      loadSavedPapers(baseRestored.email);
    }
  }, []);

  const loadSavedPapers = async (email: string) => {
    const libraryStr =
      localStorage.getItem("icaiforge_session_library") ||
      sessionStorage.getItem("icaiforge_session_library");
    if (libraryStr) {
      const parsed: SavedBankItem[] = JSON.parse(libraryStr);
      setSavedLibrary(parsed);
      if (parsed.length > 0) setActiveBank(parsed[0]);
    }
    try {
      const userSnap = await getDoc(doc(db, "users", email));
      if (userSnap.exists() && Array.isArray(userSnap.data().savedPapers)) {
        const dbPapers: SavedBankItem[] = userSnap.data().savedPapers;
        if (dbPapers.length > 0) {
          setSavedLibrary(dbPapers);
          localStorage.setItem("icaiforge_session_library", JSON.stringify(dbPapers));
          setActiveBank(dbPapers[0]);
        }
      }
    } catch {}
  };

  useEffect(() => {
    if (!adGateState.open || adGateState.secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setAdGateState((prev) => ({
        ...prev,
        secondsLeft: Math.max(0, prev.secondsLeft - 1),
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, [adGateState.open, adGateState.secondsLeft]);

  const handleLevelChange = (newLevel: string) => {
    setLevel(newLevel);
    const firstSubject = Object.keys(ICAI_SYLLABUS[newLevel])[0];
    setSubject(firstSubject);
    setTopic("");
    setTopicSearchFilter("");
  };

  const finalizeUserLogin = async (baseUser: {
    name: string;
    email: string;
    phone: string;
    telegramId?: string;
  }) => {
    const email = baseUser.email.toLowerCase().trim();
    const cleanPhone = baseUser.phone;
    const cleanTgId = String(baseUser.telegramId || "").trim();
    const hwId = getOrCreateDeviceId();

    const isAdmin =
      ADMIN_EMAILS.includes(email) ||
      (cleanTgId !== "" && ADMIN_TELEGRAM_IDS.includes(cleanTgId));

    if (isAdmin) {
      localStorage.removeItem("icaiforge_device_downloads");
      localStorage.removeItem("icaiforge_pending_pro");
      const ownerUser: UserProfile = {
        name: baseUser.name,
        email,
        phone: cleanPhone,
        telegramId: cleanTgId || undefined,
        downloadedTopicIds: [],
        isPro: true,
        hasNotesAccess: true,
        isAdmin: true,
      };
      localStorage.setItem("icaiforge_session_user", JSON.stringify(ownerUser));
      setUser(ownerUser);
      loadSavedPapers(email);
      return;
    }

    const hasPendingPro = localStorage.getItem("icaiforge_pending_pro") === "true";

    let downloadedIds: string[] = JSON.parse(localStorage.getItem("icaiforge_device_downloads") || "[]");
    let isProUser = hasPendingPro;
    let notesUnlocked = hasPendingPro;

    try {
      const checks = [
        getDoc(doc(db, "claimed_phones", cleanPhone)),
        getDoc(doc(db, "users", email)),
        getDoc(doc(db, "claimed_devices", hwId)),
      ];
      if (cleanTgId) {
        checks.push(getDoc(doc(db, "claimed_telegram", cleanTgId)));
      }

      const [phoneSnap, userSnap, deviceSnap, tgSnap] = await Promise.all(checks);

      if (userSnap.exists()) {
        const uData = userSnap.data();
        if (uData.isPro) isProUser = true;
        if (uData.hasNotesAccess || uData.isPro) notesUnlocked = true;
      }
      if (phoneSnap.exists() && (phoneSnap.data().isPro || phoneSnap.data().hasNotesAccess)) {
        isProUser = true;
        notesUnlocked = true;
      }
      if (tgSnap && tgSnap.exists() && (tgSnap.data().isPro || tgSnap.data().hasNotesAccess)) {
        isProUser = true;
        notesUnlocked = true;
      }

      const phoneCount = phoneSnap.exists() ? phoneSnap.data().downloadCount || 0 : 0;
      const userCount = userSnap.exists() ? userSnap.data().downloadCount || 0 : 0;
      const deviceCount = deviceSnap.exists() ? deviceSnap.data().downloadCount || 0 : 0;
      const tgCount = tgSnap && tgSnap.exists() ? tgSnap.data().downloadCount || 0 : 0;

      const maxUsed = Math.max(downloadedIds.length, phoneCount, userCount, deviceCount, tgCount);

      if (maxUsed > downloadedIds.length) {
        downloadedIds = Array.from({ length: maxUsed }, (_, idx) => `locked_${idx}`);
        localStorage.setItem("icaiforge_device_downloads", JSON.stringify(downloadedIds));
      }

      await setDoc(
        doc(db, "users", email),
        {
          name: baseUser.name,
          email,
          phone: cleanPhone,
          telegramId: cleanTgId || null,
          deviceId: hwId,
          downloadCount: maxUsed,
          isPro: isProUser,
          hasNotesAccess: notesUnlocked,
          lastLoginAt: Date.now(),
        },
        { merge: true }
      );
    } catch (dbErr) {
      console.log("Firestore check fallback:", dbErr);
    }

    const newUser: UserProfile = {
      name: baseUser.name,
      email,
      phone: cleanPhone,
      telegramId: cleanTgId || undefined,
      downloadedTopicIds: downloadedIds,
      isPro: isProUser,
      hasNotesAccess: notesUnlocked,
      isAdmin: false,
    };

    if (hasPendingPro) {
      await activateProForUser(newUser);
    } else {
      localStorage.setItem("icaiforge_session_user", JSON.stringify(newUser));
      setUser(newUser);
    }
    loadSavedPapers(email);
  };

  const handleTelegramLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const phoneCheck = validateIndianMobile(phoneInput);
    if (!phoneCheck.isValid) {
      setAuthError(phoneCheck.error || "Invalid Indian mobile number.");
      return;
    }

    setAuthError("");
    setLoggingIn(true);

    try {
      const res = await fetch("/api/auth/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          initData: tgInitData,
          phone: phoneCheck.cleaned,
          email: optionalEmailInput.trim(),
        }),
      });
      const json = await res.json();

      if (!json.success) {
        setAuthError(json.error || "Telegram verification failed.");
        return;
      }

      await finalizeUserLogin({
        name: json.user.name,
        email: json.user.email,
        phone: json.user.phone,
        telegramId: json.user.telegramId,
      });
    } catch {
      setAuthError("Network error while verifying Telegram session.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleGoogleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const phoneCheck = validateIndianMobile(phoneInput);
    if (!phoneCheck.isValid) {
      setAuthError(phoneCheck.error || "Invalid Indian mobile number.");
      return;
    }

    setAuthError("");
    setLoggingIn(true);

    try {
      const res = await signInWithPopup(auth, googleProvider);
      const gUser = res.user;
      const email = (gUser.email || "").toLowerCase();

      await finalizeUserLogin({
        name: gUser.displayName || "CA Aspirant",
        email,
        phone: phoneCheck.cleaned,
      });
    } catch (err: any) {
      setAuthError(err.message || "Google Sign-In failed. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("icaiforge_session_user");
    localStorage.removeItem("icaiforge_session_library");
    sessionStorage.removeItem("icaiforge_session_user");
    sessionStorage.removeItem("icaiforge_session_library");
    setUser(null);
    setSavedLibrary([]);
    setActiveBank(null);
    setJustUnlockedBanner(false);
  };

  const openRazorpayCheckout = () => {
    if (user) {
      localStorage.setItem("icaiforge_session_user", JSON.stringify(user));
    }
    window.location.href = RAZORPAY_LINK;
  };

  const openCurrentAppInChrome = () => {
    if (typeof window === "undefined") return;
    const tg = (window as any)?.Telegram?.WebApp;
    if (tg?.openLink) {
      tg.openLink(window.location.href, { try_instant_view: false });
    } else {
      window.open(window.location.href, "_blank");
    }
  };

  const freeDownloadsRemaining = user
    ? user.isPro || user.isAdmin
      ? 999
      : Math.max(0, MAX_FREE_TOPICS - user.downloadedTopicIds.length)
    : 0;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (scopeMode === "TOPIC_ONLY" && !topic.trim()) {
      setError("Please select a specific topic/chapter from the dropdown or switch to Full Syllabus Mock.");
      return;
    }

    if (!user.isPro && !user.isAdmin && freeDownloadsRemaining <= 0) {
      setShowUpgradeModal(true);
      return;
    }

    setLoading(true);
    setError("");

    const displayTopic = scopeMode === "MIXED_EXAM" ? "Full Subject Mock (All Chapters)" : topic;
    const steps =
      mode === "PYQ"
        ? [
            `Scanning Last 7 Years ICAI Exam, RTP & MTP Papers for ${displayTopic}...`,
            `Building ${targetMarks}-Mark ICAI Blueprint & Case Studies...`,
            "Finalizing Question Paper (Solutions load automatically next)...",
          ]
        : [
            `Creating Fresh Unseen ICAI Case Studies for ${displayTopic}...`,
            `Calibrating ${targetMarks}-Mark Weightage & Examiner Adjustments...`,
            "Finalizing Question Paper (Solutions load automatically next)...",
          ];

    let i = 0;
    setStepText(steps[0]);
    const interval = setInterval(() => {
      i = (i + 1) % steps.length;
      setStepText(steps[i]);
    }, 2800);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          level,
          subject,
          topic: scopeMode === "MIXED_EXAM" ? "ALL_TOPICS" : topic,
          scopeMode,
          targetMarks,
          mode,
          email: user.email,
          stage: "QUESTIONS_ONLY",
        }),
      });
      const json = await res.json();

      clearInterval(interval);

      if (!json?.success || !Array.isArray(json.data?.questions)) {
        setError(json?.error || "High server load right now. Please click Generate once more.");
      } else {
        const newItem: SavedBankItem = {
          id: Date.now().toString(),
          createdAt: new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
          }),
          level,
          subject,
          topic: displayTopic,
          mode,
          scopeMode,
          targetMarks,
          downloaded: false,
          data: {
            ...json.data,
            solutions: Array.isArray(json.data.solutions) ? json.data.solutions : [],
          },
        };

        const updatedLibrary = [newItem, ...savedLibrary].slice(0, 20);
        setSavedLibrary(updatedLibrary);
        setActiveBank(newItem);
        setPreviewTab("QUESTIONS");
        setShowAllAnswersKey(false);
        setRevealedAnswers({});
        localStorage.setItem("icaiforge_session_library", JSON.stringify(updatedLibrary));

        setDoc(
          doc(db, "users", user.email),
          { savedPapers: updatedLibrary },
          { merge: true }
        ).catch(() => {});

        // Fetch full ICAI solutions & working notes silently in background
        fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            level,
            subject,
            topic: scopeMode === "MIXED_EXAM" ? "ALL_TOPICS" : topic,
            scopeMode,
            targetMarks,
            mode,
            email: user.email,
            stage: "SOLUTIONS_ONLY",
            existingQuestions: json.data.questions,
          }),
        })
          .then((r) => r.json())
          .then((solJson) => {
            if (solJson?.success && Array.isArray(solJson.data?.solutions)) {
              const completedItem: SavedBankItem = {
                ...newItem,
                data: {
                  ...newItem.data,
                  solutions: solJson.data.solutions,
                },
              };
              setActiveBank((prev) => (prev?.id === newItem.id ? completedItem : prev));
              setSavedLibrary((prevLib) => {
                const nextLib = prevLib.map((it) => (it.id === newItem.id ? completedItem : it));
                localStorage.setItem("icaiforge_session_library", JSON.stringify(nextLib));
                setDoc(doc(db, "users", user.email), { savedPapers: nextLib }, { merge: true }).catch(() => {});
                return nextLib;
              });
            }
          })
          .catch(() => {});
      }
    } catch {
      clearInterval(interval);
      setError("Network interrupted. Please click Generate again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePracticeNoteChapter = (note: CaInterNoteChapter) => {
    setLevel("CA Intermediate");
    setSubject(note.paper);
    setScopeMode("TOPIC_ONLY");
    setTopic(note.generatorTopic);
    setTopicSearchFilter("");
    setActiveSection("GENERATOR");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDownloadProtectedNote = async (note: CaInterNoteChapter) => {
    if (!user) return;
    if (!user.hasNotesAccess && !user.isPro && !user.isAdmin) {
      setShowUpgradeModal(true);
      return;
    }

    setDownloadingNoteSlug(note.slug);
    setNotesError("");

    try {
      if (isInsideTelegramWebView()) {
        const tg = (window as any)?.Telegram?.WebApp;
        const directNoteUrl = `${window.location.origin}/api/notes/${note.slug}?email=${encodeURIComponent(
          user.email
        )}&download=1`;
        if (tg?.openLink) {
          tg.openLink(directNoteUrl, { try_instant_view: false });
          setTgBrowserNotice(
            `PDF "${note.chapterTitle}" ko aapke phone ke browser/PDF viewer mein khol diya gaya hai. Agar direct na khule toh neeche "Open in Chrome" dabayein.`
          );
          return;
        }
      }

      const res = await fetch(`/api/notes/${note.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          hasNotesAccess: user.hasNotesAccess,
          isPro: user.isPro || user.isAdmin,
        }),
      });

      if (!res.ok) {
        const errJson = await res.json();
        setNotesError(errJson.error || "Unable to download protected PDF.");
        return;
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${note.slug}-ICAIForge.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      setNotesError("Download interrupted. Please try again.");
    } finally {
      setDownloadingNoteSlug(null);
    }
  };

  const executeDownloadAfterGate = async (bankItem: SavedBankItem, type: "Questions" | "Solutions") => {
    if (!user || !bankItem) return;
    const alreadyUnlockedThisTopic = user.downloadedTopicIds.includes(bankItem.id);

    if (!user.isPro && !user.isAdmin && !alreadyUnlockedThisTopic) {
      const updatedIds = [...user.downloadedTopicIds, bankItem.id];
      const updatedUser = { ...user, downloadedTopicIds: updatedIds };
      setUser(updatedUser);
      localStorage.setItem("icaiforge_session_user", JSON.stringify(updatedUser));
      localStorage.setItem("icaiforge_device_downloads", JSON.stringify(updatedIds));

      const updatedLib = savedLibrary.map((it) => (it.id === bankItem.id ? { ...it, downloaded: true } : it));
      setSavedLibrary(updatedLib);
      localStorage.setItem("icaiforge_session_library", JSON.stringify(updatedLib));

      try {
        const newCount = updatedIds.length;
        const hwId = deviceId || getOrCreateDeviceId();
        const writes = [
          setDoc(
            doc(db, "claimed_phones", user.phone),
            { email: user.email, deviceId: hwId, ip: clientIp, downloadCount: newCount, updatedAt: Date.now() },
            { merge: true }
          ),
          setDoc(
            doc(db, "claimed_devices", hwId),
            { email: user.email, phone: user.phone, ip: clientIp, downloadCount: newCount, updatedAt: Date.now() },
            { merge: true }
          ),
          setDoc(
            doc(db, "users", user.email),
            { downloadCount: newCount, phone: user.phone, deviceId: hwId, ip: clientIp },
            { merge: true }
          ),
        ];
        if (user.telegramId) {
          writes.push(
            setDoc(
              doc(db, "claimed_telegram", user.telegramId),
              { email: user.email, phone: user.phone, deviceId: hwId, downloadCount: newCount, updatedAt: Date.now() },
              { merge: true }
            )
          );
        }
        await Promise.all(writes);
      } catch {}
    }

    generateAndSavePDF(bankItem, type);
  };

  const handleDownloadClick = async (bankItem: SavedBankItem, type: "Questions" | "Solutions") => {
    if (!user || !bankItem) return;
    if (user.isPro || user.isAdmin) {
      generateAndSavePDF(bankItem, type);
      return;
    }

    const alreadyUnlockedThisTopic = user.downloadedTopicIds.includes(bankItem.id);
    if (!alreadyUnlockedThisTopic && user.downloadedTopicIds.length >= MAX_FREE_TOPICS) {
      setShowUpgradeModal(true);
      return;
    }

    setAdGateState({ open: true, secondsLeft: 15, bankItem, type });
  };

  const generateAndSavePDF = (bankItem: SavedBankItem, type: "Questions" | "Solutions") => {
    const solutionsList = Array.isArray(bankItem.data?.solutions) ? bankItem.data.solutions : [];
    const questionsList = Array.isArray(bankItem.data?.questions) ? bankItem.data.questions : [];

    if (type === "Solutions" && solutionsList.length === 0) {
      setError("ICAI Suggested Answers are still compiling in background—please wait 3–4 seconds and click again.");
      return;
    }

    const docPdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 16;
    const safeWidth = pageWidth - margin * 2 - 10;
    const bottomLimit = pageHeight - 24;

    const sanitizeText = (raw: any) => {
      return String(raw || "")
        .replace(/\[\[(.*?)\]\]/g, "$1")
        .replace(/\*\*/g, "")
        .replace(/₹/g, "Rs. ")
        .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, " ")
        .replace(/([=\-_]{12,})/g, "--------------------");
    };

    const splitSafe = (
      text: string,
      fontStyle: "normal" | "bold" | "italic" | "bolditalic",
      fontSize: number,
      width: number = safeWidth
    ): string[] => {
      docPdf.setFont("times", fontStyle);
      docPdf.setFontSize(fontSize);
      return docPdf.splitTextToSize(text, width, { fontName: "times", fontStyle, fontSize });
    };

    const drawPageBorder = () => {
      docPdf.setDrawColor(0, 0, 0);
      docPdf.setLineWidth(0.6);
      docPdf.rect(10, 10, pageWidth - 20, pageHeight - 20);
      docPdf.setLineWidth(0.2);
      docPdf.rect(11.5, 11.5, pageWidth - 23, pageHeight - 23);
    };

    const addContinuedPage = () => {
      docPdf.addPage();
      drawPageBorder();
      const runningHeader = splitSafe(
        `${bankItem.level} - ${bankItem.subject} (${type})`,
        "bolditalic",
        8.5,
        safeWidth
      )[0];
      docPdf.setFont("times", "bolditalic");
      docPdf.setFontSize(8.5);
      docPdf.setTextColor(60, 60, 60);
      docPdf.text(runningHeader, margin, 17);
      docPdf.setDrawColor(0, 0, 0);
      docPdf.setLineWidth(0.3);
      docPdf.line(margin, 19, pageWidth - margin, 19);
      return 25;
    };

    const writeWrappedLines = (
      text: string,
      fontStyle: "normal" | "bold" | "italic",
      fontSize: number,
      color: [number, number, number],
      lineHeight: number,
      startY: number
    ) => {
      let currY = startY;
      const paragraphs = sanitizeText(text).split("\n");
      for (const para of paragraphs) {
        if (!para.trim()) {
          currY += lineHeight * 0.6;
          if (currY > bottomLimit) currY = addContinuedPage();
          continue;
        }
        const wrapped = splitSafe(para, fontStyle, fontSize, safeWidth);
        for (const line of wrapped) {
          if (currY > bottomLimit) currY = addContinuedPage();
          docPdf.setFont("times", fontStyle);
          docPdf.setFontSize(fontSize);
          docPdf.setTextColor(color[0], color[1], color[2]);
          docPdf.text(line, margin + 2, currY);
          currY += lineHeight;
        }
      }
      return currY;
    };

    const totalMarks = questionsList.reduce((sum: number, q: any) => {
      const num = parseInt(String(q.marks).replace(/\D/g, ""), 10);
      return sum + (isNaN(num) ? 5 : num);
    }, 0);

    drawPageBorder();

    if (type === "Questions") {
      docPdf.setFont("times", "bold");
      docPdf.setFontSize(9);
      docPdf.setTextColor(0, 0, 0);
      docPdf.text("Roll No. .....................................", pageWidth - margin, 18, { align: "right" });
    }

    docPdf.setTextColor(0, 0, 0);
    docPdf.setFont("times", "bold");
    docPdf.setFontSize(13);
    docPdf.text(`${bankItem.level.toUpperCase()} EXAMINATION`, pageWidth / 2, 25, { align: "center" });

    const subjLines = splitSafe(bankItem.subject.toUpperCase(), "bold", 10.5, safeWidth);
    docPdf.setFont("times", "bold");
    docPdf.setFontSize(10.5);
    docPdf.text(subjLines, pageWidth / 2, 31, { align: "center" });

    let y = 31 + subjLines.length * 4.8 + 1;
    const subHeader =
      type === "Questions"
        ? `QUESTION BANK & CASE STUDIES: ${bankItem.topic.toUpperCase()}`
        : `SUGGESTED ANSWERS & WORKING NOTES: ${bankItem.topic.toUpperCase()}`;
    const subHeaderLines = splitSafe(subHeader, "bolditalic", 9.5, safeWidth);
    docPdf.setFont("times", "bolditalic");
    docPdf.setFontSize(9.5);
    docPdf.text(subHeaderLines, pageWidth / 2, y, { align: "center" });

    y += subHeaderLines.length * 4.8 + 2;
    docPdf.setLineWidth(0.4);
    docPdf.line(margin, y, pageWidth - margin, y);
    y += 5;

    docPdf.setFont("times", "bold");
    docPdf.setFontSize(9);
    const leftMeta =
      bankItem.mode === "PYQ"
        ? "Source: ICAI Past 7 Years PYQs, RTPs & MTPs"
        : "Pattern: ICAI New Scheme Case-Study Bank";
    docPdf.text(leftMeta, margin, y);
    docPdf.text(`Total Marks: ${totalMarks}`, pageWidth - margin, y, { align: "right" });

    y += 3;
    docPdf.line(margin, y, pageWidth - margin, y);
    y += 5;

    const instructionText =
      type === "Questions"
        ? "Note: Working notes should form part of the respective answers. Wherever necessary, suitable assumptions may be made and disclosed by way of note."
        : "Note: Suggested answers follow ICAI evaluation standards with relevant statutory provisions, formulas, and working notes.";
    y = writeWrappedLines(instructionText, "italic", 8.5, [45, 45, 45], 4.2, y);
    y += 4;

    if (type === "Questions") {
      questionsList.forEach((q: any) => {
        if (y + 18 > bottomLimit) y = addContinuedPage();
        docPdf.setFillColor(238, 238, 238);
        docPdf.rect(margin, y - 4, pageWidth - margin * 2, 6.5, "F");
        const qHeaderLeft = splitSafe(
          `Question ${q.qNo}.  [${sanitizeText(q.source)}]`,
          "bold",
          9.5,
          safeWidth - 20
        )[0];
        docPdf.setFont("times", "bold");
        docPdf.setFontSize(9.5);
        docPdf.setTextColor(0, 0, 0);
        docPdf.text(qHeaderLeft, margin + 2, y);
        docPdf.text(`(${sanitizeText(q.marks)})`, pageWidth - margin - 2, y, { align: "right" });
        y += 7;
        y = writeWrappedLines(q.questionText, "normal", 10, [15, 15, 15], 4.8, y);
        y += 3;
        if (y <= bottomLimit) {
          docPdf.setDrawColor(195, 195, 195);
          docPdf.setLineWidth(0.2);
          docPdf.line(margin, y, pageWidth - margin, y);
          y += 6;
        }
      });
    } else {
      solutionsList.forEach((s: any) => {
        if (y + 18 > bottomLimit) y = addContinuedPage();
        docPdf.setFillColor(238, 238, 238);
        docPdf.rect(margin, y - 4, pageWidth - margin * 2, 6.5, "F");
        docPdf.setFont("times", "bold");
        docPdf.setFontSize(9.5);
        docPdf.setTextColor(0, 0, 0);
        docPdf.text(`Answer to Question ${s.qNo}`, margin + 2, y);
        y += 7;
        if (s.provisionOrFormula) {
          y = writeWrappedLines(
            `Applicable Provision / Formula: ${s.provisionOrFormula}`,
            "bold",
            9.5,
            [20, 20, 20],
            4.6,
            y
          );
          y += 1.5;
        }
        y = writeWrappedLines(
          `Working Notes & Computation:\n${s.workingNotes}`,
          "normal",
          9.5,
          [20, 20, 20],
          4.6,
          y
        );
        y += 1.5;
        y = writeWrappedLines(
          `Final Conclusion / Answer: ${s.finalAnswer}`,
          "bold",
          9.5,
          [0, 0, 0],
          4.8,
          y
        );
        y += 3;
        if (y <= bottomLimit) {
          docPdf.setDrawColor(195, 195, 195);
          docPdf.setLineWidth(0.2);
          docPdf.line(margin, y, pageWidth - margin, y);
          y += 6;
        }
      });
    }

    const totalPages = docPdf.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      docPdf.setPage(p);
      docPdf.setFont("times", "italic");
      docPdf.setFontSize(8);
      docPdf.setTextColor(80, 80, 80);
      docPdf.text(`ICAIForge AI - Licensed to ${sanitizeText(user?.name)} (${user?.phone})`, margin, pageHeight - 13);
      docPdf.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 13, { align: "right" });
    }

    const fileName = `${bankItem.topic.replace(/\s+/g, "_")}_ICAI_${bankItem.mode}_${type}.pdf`;

    if (isInsideTelegramWebView()) {
      const pdfDataUri = docPdf.output("datauristring");
      const newWin = window.open();
      if (newWin) {
        newWin.document.write(
          `<iframe width="100%" height="100%" style="border:none;" src="${pdfDataUri}"></iframe>`
        );
      }
      setTgBrowserNotice(
        `Telegram in-app browser mein direct file save block hoti hai — PDF download karne ke liye "Open in Chrome" dabayein.`
      );
      return;
    }

    docPdf.save(fileName);
  };

  const deleteHistoryItem = (id: string) => {
    const filtered = savedLibrary.filter((item) => item.id !== id);
    setSavedLibrary(filtered);
    localStorage.setItem("icaiforge_session_library", JSON.stringify(filtered));
    if (user) {
      setDoc(doc(db, "users", user.email), { savedPapers: filtered }, { merge: true }).catch(() => {});
    }
    if (activeBank?.id === id) {
      setActiveBank(filtered.length > 0 ? filtered[0] : null);
    }
  };

  const availableSubjects = Object.keys(ICAI_SYLLABUS[level] || {});
  const availableTopics = ICAI_SYLLABUS[level]?.[subject] || [];
  const filteredTopics = availableTopics.filter((t) =>
    t.toLowerCase().includes(topicSearchFilter.toLowerCase())
  );

  const displayedNotes =
    selectedNotesPaper === "ALL"
      ? CA_INTER_NOTES
      : CA_INTER_NOTES.filter((n) => n.paperKey === selectedNotesPaper);

  const activeQuestions = Array.isArray(activeBank?.data?.questions) ? activeBank.data.questions : [];
  const activeSolutions = Array.isArray(activeBank?.data?.solutions) ? activeBank.data.solutions : [];

  return (
    <div className="min-h-screen bg-[#09090B] text-white selection:bg-blue-500 selection:text-white overflow-x-hidden relative">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[130px] pointer-events-none" />

      {/* NAVBAR */}
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap justify-between items-center gap-3 border-b border-white/10">
        <div
          onClick={() => setActiveSection("GENERATOR")}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <div className="p-2 bg-gradient-to-tr from-blue-600 to-emerald-500 rounded-xl shadow-lg shadow-blue-500/20">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg sm:text-xl font-bold tracking-tight">
            ICAI<span className="text-blue-500">Forge</span> AI
          </span>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/10">
          <button
            onClick={() => setActiveSection("GENERATOR")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
              activeSection === "GENERATOR"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-300 hover:text-white"
            }`}
          >
            AI Paper Generator
          </button>
          <button
            onClick={() => setActiveSection("NOTES")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeSection === "NOTES"
                ? "bg-amber-500 text-black shadow"
                : "text-amber-300 hover:text-amber-200"
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>CA Inter Notes ({CA_INTER_NOTES.length} PDFs)</span>
          </button>
        </div>

        {user ? (
          <div className="flex items-center gap-2">
            {isTelegramEnv && (
              <button
                onClick={openCurrentAppInChrome}
                className="px-3 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 hover:bg-sky-500/30 text-xs font-bold cursor-pointer transition"
              >
                Open in Chrome ↗
              </button>
            )}

            <button
              onClick={() => setIsDrawerOpen(true)}
              className="px-3 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-300 hover:bg-blue-600/30 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>My Papers ({savedLibrary.length})</span>
            </button>

            {!user.isPro && !user.isAdmin && (
              <button
                onClick={() => setShowUpgradeModal(true)}
                className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs cursor-pointer hover:opacity-90"
              >
                Unlock ₹29
              </button>
            )}

            <button onClick={handleLogout} title="Logout" className="p-1.5 text-gray-400 hover:text-white cursor-pointer">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-2 text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-400">
            <ShieldCheck className="w-4 h-4" /> ICAI New Scheme 2026
          </div>
        )}
      </nav>

      {/* TELEGRAM PDF HELPER BANNER */}
      {tgBrowserNotice && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <div className="p-4 rounded-2xl bg-sky-500/15 border border-sky-400/40 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-sky-200 flex-1">{tgBrowserNotice}</p>
            <div className="flex items-center gap-2">
              <button
                onClick={openCurrentAppInChrome}
                className="px-3.5 py-2 rounded-xl bg-sky-500 text-black font-bold text-xs cursor-pointer hover:opacity-95"
              >
                Open in Chrome ↗
              </button>
              <button
                onClick={() => setTgBrowserNotice("")}
                className="p-1 text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAYMENT SUCCESS CELEBRATION BANNER */}
      {user && justUnlockedBanner && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-amber-500/15 to-emerald-500/20 border border-emerald-400/40 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Crown className="w-6 h-6 text-amber-400 shrink-0" />
              <div>
                <p className="text-sm font-extrabold text-white">
                  Payment Successful! Lifetime Pro & All {CA_INTER_NOTES.length} Notes PDFs Unlocked
                </p>
                <p className="text-xs text-emerald-300">
                  Aap abhi saare CA Inter PDFs download kar sakte hain aur unlimited AI Question Papers bana sakte hain.
                </p>
              </div>
            </div>
            <button
              onClick={() => setJustUnlockedBanner(false)}
              className="p-1 text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-24">
        <div className="text-center mb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500/15 via-emerald-500/15 to-amber-500/15 text-blue-300 border border-blue-400/25 mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>ICAI New Scheme 2026–27</span>
            <span className="text-white/25">•</span>
            <span className="text-emerald-300">Chapter-Locked AI Papers & All 6 Papers Notes</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-3">
            Score 60+ in CA Exams with{" "}
            <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
              ICAI-Standard Practice
            </span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mb-5">
            Generate chapter-locked ICAI question papers with highlighted examiner keywords, or download crisp revision notes for all 6 CA Inter papers.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-2xl mx-auto text-left">
            <div className="px-3.5 py-2.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">Chapter-Locked Mode</p>
                <p className="text-[11px] text-gray-400">No out-of-syllabus mix</p>
              </div>
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">Examiner Keywords</p>
                <p className="text-[11px] text-gray-400">SA, Section & AS highlighted</p>
              </div>
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-2.5">
              <FileCheck2 className="w-4 h-4 text-blue-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">All 6 Papers Vault</p>
                <p className="text-[11px] text-gray-400">Instant A4 exam-ready PDFs</p>
              </div>
            </div>
          </div>
        </div>

        {!user ? (
          <div className="max-w-md mx-auto bg-zinc-900/85 backdrop-blur-xl border border-white/10 rounded-3xl p-7 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-3 text-blue-400">
                {isTelegramEnv ? <Send className="w-6 h-6 text-sky-400" /> : <Lock className="w-6 h-6" />}
              </div>
              <h2 className="text-2xl font-bold">
                {isTelegramEnv ? "Telegram Instant Access" : "Aspirant Verified Login"}
              </h2>
              <p className="text-xs text-gray-400 mt-1.5">
                {isTelegramEnv ? (
                  <>
                    Welcome <b>{tgUserPreview?.name}</b>! Enter your valid 10-digit Indian mobile number to continue inside Telegram (unlocks <b>2 Free Topics</b> + Sample Notes).
                  </>
                ) : (
                  <>
                    Enter your valid 10-digit Indian mobile number and sign in with Google to unlock <b>2 Free Topics</b> + Free Notes Sample.
                  </>
                )}
              </p>
            </div>

            {isTelegramEnv ? (
              <form onSubmit={handleTelegramLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">
                    Indian Mobile / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="9876543210"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-black/60 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">
                    Email ID <span className="text-gray-500">(Optional — for payment backup)</span>
                  </label>
                  <input
                    type="email"
                    placeholder="yourname@gmail.com"
                    value={optionalEmailInput}
                    onChange={(e) => setOptionalEmailInput(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-500"
                  />
                </div>

                {authError && (
                  <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-2.5 text-center">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full py-3.5 mt-2 rounded-xl font-bold text-sm bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:opacity-95 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-lg"
                >
                  {loggingIn ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Continue with Telegram
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleGoogleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">
                    Indian Mobile / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="9876543210"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-black/60 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {authError && (
                  <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-2.5 text-center">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full py-3.5 mt-2 rounded-xl font-bold text-sm bg-white text-black hover:bg-gray-100 transition flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 shadow-lg"
                >
                  {loggingIn ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                        <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.23 1.18-3.26 0-6.02-2.2-7-5.16H1.01v3.14C3.05 21.2 7.24 24 12 24Z" />
                        <path fill="#FBBC05" d="M5 14.01c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.15H1.01C.37 7.43 0 8.87 0 10.39s.37 2.96 1.01 4.24l3.99-3.12Z" />
                        <path fill="#EA4335" d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.01 6.85l3.99 3.14c.98-2.96 3.74-5.24 7-5.24Z" />
                      </svg>
                      Continue with Google
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        ) : activeSection === "NOTES" ? (
          <div className="bg-zinc-900/75 backdrop-blur-xl border border-amber-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-zinc-900 to-emerald-500/10 border border-amber-500/25 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-2">
                  <Crown className="w-3 h-3" /> COMPLETE 6-PAPER REVISION VAULT • {CA_INTER_NOTES.length} PDFs
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  CA Intermediate Chapter-Wise Revision Notes
                </h2>
                <p className="text-xs sm:text-sm text-gray-300 mt-1">
                  Last-day exam revision notes with highlighted Sections, Standards & key ICAI terms.
                </p>
              </div>

              {user.hasNotesAccess || user.isPro || user.isAdmin ? (
                <div className="px-4 py-2.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold flex items-center gap-2 shrink-0">
                  <Crown className="w-4 h-4 text-amber-400" /> Lifetime Vault Unlocked
                </div>
              ) : (
                <div className="flex flex-col items-stretch sm:items-end shrink-0">
                  <button
                    onClick={() => setShowUpgradeModal(true)}
                    className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold text-xs sm:text-sm cursor-pointer hover:opacity-95 shadow-lg shadow-amber-500/20"
                  >
                    Unlock All {CA_INTER_NOTES.length} PDFs — ₹29
                  </button>
                  <span className="text-[10px] text-gray-400 mt-1 text-center">
                    One-time payment • Lifetime validity
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {CA_INTER_PAPERS_LIST.map((paperItem) => (
                <button
                  key={paperItem}
                  onClick={() => setSelectedNotesPaper(paperItem)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    selectedNotesPaper === paperItem
                      ? "bg-amber-500 text-black"
                      : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"
                  }`}
                >
                  {paperItem === "ALL" ? `All 6 Papers (${CA_INTER_NOTES.length})` : paperItem}
                </button>
              ))}
            </div>

            {notesError && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs text-center">
                {notesError}
              </div>
            )}

            <div className="grid grid-cols-1 gap-3.5 max-h-[600px] overflow-y-auto pr-1">
              {displayedNotes.map((note) => {
                const isUnlocked = Boolean(user.hasNotesAccess || user.isPro || user.isAdmin);
                return (
                  <div
                    key={note.slug}
                    className="p-4 sm:p-5 rounded-2xl bg-black/50 border border-white/10 hover:border-amber-500/30 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-blue-400">{note.paper}</span>
                      <h3 className="text-sm sm:text-base font-bold text-white">{note.chapterTitle}</h3>
                      <p className="text-[11px] text-gray-400">
                        ICAI New Scheme • Exam Revision PDF + Highlighted Keywords
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        onClick={() => setSamplePreviewNote(note)}
                        className="px-3 py-2 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 text-xs font-semibold text-gray-200 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-amber-400" /> Sample
                      </button>

                      {isUnlocked ? (
                        <button
                          onClick={() => handleDownloadProtectedNote(note)}
                          disabled={downloadingNoteSlug === note.slug}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/40 hover:bg-emerald-600/30 text-emerald-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          {downloadingNoteSlug === note.slug ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                          Download PDF
                        </button>
                      ) : (
                        <button
                          onClick={() => setShowUpgradeModal(true)}
                          className="px-3.5 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 hover:bg-amber-500/30 text-amber-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Lock className="w-3.5 h-3.5" /> Unlock ₹29
                        </button>
                      )}

                      <button
                        onClick={() => handlePracticeNoteChapter(note)}
                        className="px-3 py-2 rounded-xl bg-blue-600/20 border border-blue-500/40 hover:bg-blue-600/30 text-blue-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>AI Paper</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-zinc-900/75 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-6 pb-4 border-b border-white/10">
              <p className="text-sm text-gray-300">
                Welcome, <span className="font-bold text-white">{user.name}</span>{" "}
                <span className="text-xs text-gray-500">({user.phone})</span>
              </p>
              <div className="flex items-center gap-2">
                {user.isAdmin || user.isPro ? (
                  <span className="text-xs text-amber-400 font-bold flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5" /> UNLIMITED PRO
                  </span>
                ) : (
                  <span className="text-xs text-emerald-400 font-semibold">
                    Free Credits: {freeDownloadsRemaining}/{MAX_FREE_TOPICS} Topics
                  </span>
                )}
              </div>
            </div>

            <form onSubmit={handleGenerate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2.5">1. Choose Question Source</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setMode("PYQ")}
                    className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
                      mode === "PYQ"
                        ? "bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-500/10"
                        : "bg-black/40 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <History className={`w-6 h-6 mt-0.5 ${mode === "PYQ" ? "text-blue-400" : "text-gray-400"}`} />
                    <div>
                      <p className="font-bold text-sm text-white">ICAI Past 7 Yrs PYQs + RTP/MTP</p>
                      <p className="text-xs text-gray-400 mt-0.5">Authentic questions from past exams, RTPs & MTPs</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode("REVISION")}
                    className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
                      mode === "REVISION"
                        ? "bg-emerald-600/20 border-emerald-500 shadow-lg shadow-emerald-500/10"
                        : "bg-black/40 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <BrainCircuit className={`w-6 h-6 mt-0.5 ${mode === "REVISION" ? "text-emerald-400" : "text-gray-400"}`} />
                    <div>
                      <p className="font-bold text-sm text-white">AI ICAI-Pattern Case Studies</p>
                      <p className="text-xs text-gray-400 mt-0.5">Fresh unseen practical & application exam questions</p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">2. Select CA Level</label>
                  <select
                    value={level}
                    onChange={(e) => handleLevelChange(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 transition"
                  >
                    {Object.keys(ICAI_SYLLABUS).map((lvl) => (
                      <option key={lvl} value={lvl}>{lvl}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">3. Select Subject</label>
                  <select
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      setTopic("");
                      setTopicSearchFilter("");
                    }}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 transition"
                  >
                    {availableSubjects.map((sub) => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="sm:col-span-2 relative" ref={topicBoxRef}>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-300">
                      4. Chapter / Topic Scope
                    </label>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      scopeMode === "TOPIC_ONLY"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-purple-500/15 text-purple-300"
                    }`}>
                      {scopeMode === "TOPIC_ONLY" ? "Strictly Single-Chapter Mode" : "Mixed Full-Syllabus Mock"}
                    </span>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Click to pick chapter or All Topics / Full Mock..."
                      value={
                        scopeMode === "MIXED_EXAM"
                          ? "All Topics / Full Syllabus Mock"
                          : isTopicDropdownOpen
                          ? topicSearchFilter
                          : topic
                      }
                      onFocus={() => {
                        setIsTopicDropdownOpen(true);
                        setTopicSearchFilter("");
                      }}
                      onClick={() => {
                        setIsTopicDropdownOpen(true);
                        setTopicSearchFilter("");
                      }}
                      onChange={(e) => {
                        setScopeMode("TOPIC_ONLY");
                        setTopicSearchFilter(e.target.value);
                        setTopic(e.target.value);
                        setIsTopicDropdownOpen(true);
                      }}
                      className="w-full bg-black/60 border border-white/15 rounded-xl pl-4 pr-16 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                    />

                    {(topic || scopeMode === "MIXED_EXAM") && (
                      <button
                        type="button"
                        title="Clear selected topic"
                        onClick={() => {
                          setTopic("");
                          setTopicSearchFilter("");
                          setScopeMode("TOPIC_ONLY");
                          setIsTopicDropdownOpen(true);
                        }}
                        className="absolute right-9 top-3.5 p-0.5 rounded-full bg-white/10 hover:bg-red-500/30 text-gray-300 hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setIsTopicDropdownOpen((prev) => !prev)}
                      className="absolute right-3 top-3.5 text-gray-400 hover:text-white cursor-pointer"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>

                  {isTopicDropdownOpen && (
                    <div className="absolute z-30 mt-1.5 w-full max-h-64 overflow-y-auto rounded-2xl bg-zinc-950 border border-white/15 shadow-2xl py-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setScopeMode("MIXED_EXAM");
                          setTopic("ALL_TOPICS");
                          setTopicSearchFilter("");
                          setIsTopicDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-bold text-purple-300 hover:bg-purple-500/15 border-b border-white/10 flex items-center justify-between cursor-pointer"
                      >
                        <span>All Topics / Full Syllabus Mock (Mixed Chapters)</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20">MIXED</span>
                      </button>

                      {filteredTopics.length === 0 ? (
                        <div className="px-4 py-3 text-xs text-gray-400">
                          Custom topic: <b>&quot;{topicSearchFilter}&quot;</b> (Click Generate to use)
                        </div>
                      ) : (
                        filteredTopics.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              setScopeMode("TOPIC_ONLY");
                              setTopic(t);
                              setTopicSearchFilter("");
                              setIsTopicDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-xs hover:bg-blue-600/20 transition cursor-pointer flex items-center justify-between ${
                              topic === t && scopeMode === "TOPIC_ONLY"
                                ? "bg-blue-600/25 text-blue-300 font-bold"
                                : "text-gray-200"
                            }`}
                          >
                            <span>{t}</span>
                            {topic === t && scopeMode === "TOPIC_ONLY" && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                            )}
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">5. Marks & Time</label>
                  <select
                    value={targetMarks}
                    onChange={(e) => setTargetMarks(e.target.value as "15" | "30" | "100")}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 transition"
                  >
                    <option value="15">15 Marks • Mini Test (25m)</option>
                    <option value="30">30 Marks • Chapter Test (55m)</option>
                    <option value="100">100 Marks • Full Mock (3h)</option>
                  </select>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                type="submit"
                className="w-full py-4 rounded-xl font-bold text-base bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 hover:opacity-95 transition shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> {stepText}
                  </>
                ) : user.isPro || user.isAdmin || freeDownloadsRemaining > 0 ? (
                  <>
                    <Sparkles className="w-5 h-5" /> Generate {targetMarks}-Mark ICAI Paper & Answer Key
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" /> Free Limit Reached • Unlock Lifetime Access (₹29)
                  </>
                )}
              </motion.button>
            </form>

            {error && (
              <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            <AnimatePresence>
              {activeBank && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-10 pt-8 border-t border-white/10"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>
                        {activeBank.topic} ({activeQuestions.length} Qs • {activeBank.targetMarks || 30} Marks) Ready!
                      </span>
                    </div>
                    <span className="text-xs text-gray-400">
                      {activeSolutions.length > 0
                        ? "✓ Answer Key Ready"
                        : "⏳ Compiling Answer Key in background..."}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <button
                      onClick={() => handleDownloadClick(activeBank, "Questions")}
                      className="flex items-center justify-between p-4 rounded-2xl bg-blue-600/15 border border-blue-500/30 hover:bg-blue-600/25 transition cursor-pointer"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <FileText className="w-7 h-7 text-blue-400" />
                        <div>
                          <p className="font-bold text-sm text-white">1. Question Paper PDF</p>
                          <p className="text-xs text-gray-400">Official ICAI Exam Format</p>
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-blue-400" />
                    </button>

                    <button
                      onClick={() => handleDownloadClick(activeBank, "Solutions")}
                      className="flex items-center justify-between p-4 rounded-2xl bg-emerald-600/15 border border-emerald-500/30 hover:bg-emerald-600/25 transition cursor-pointer"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                        <div>
                          <p className="font-bold text-sm text-white">2. ICAI Suggested Answers PDF</p>
                          <p className="text-xs text-gray-400">
                            {activeSolutions.length > 0 ? "Step-by-Step Working Notes" : "Preparing Working Notes..."}
                          </p>
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-emerald-400" />
                    </button>
                  </div>

                  <div className="bg-black/50 border border-white/10 rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3 mb-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setPreviewTab("QUESTIONS")}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                            previewTab === "QUESTIONS" ? "bg-blue-600 text-white" : "bg-white/5 text-gray-400 hover:text-white"
                          }`}
                        >
                          Questions ({activeQuestions.length})
                        </button>
                        <button
                          onClick={() => {
                            setPreviewTab("SOLUTIONS");
                            setShowAllAnswersKey(true);
                          }}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                            previewTab === "SOLUTIONS" ? "bg-emerald-600 text-white" : "bg-white/5 text-gray-400 hover:text-white"
                          }`}
                        >
                          ICAI Keyword Answer Key ({activeSolutions.length})
                        </button>
                      </div>

                      {previewTab === "QUESTIONS" && (
                        <button
                          onClick={() => {
                            const nextState = !showAllAnswersKey;
                            setShowAllAnswersKey(nextState);
                            const map: Record<number, boolean> = {};
                            activeQuestions.forEach((q: any) => {
                              map[q.qNo] = nextState;
                            });
                            setRevealedAnswers(map);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500/25 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          {showAllAnswersKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          {showAllAnswersKey ? "Hide ICAI Keyword Answer Key" : "View ICAI Keyword Answer Key"}
                        </button>
                      )}
                    </div>

                    <div className="max-h-[420px] overflow-y-auto space-y-4 pr-1">
                      {previewTab === "QUESTIONS"
                        ? activeQuestions.map((q: any, idx: number) => {
                            const isLockedPreview =
                              !user.isPro &&
                              !user.isAdmin &&
                              !user.downloadedTopicIds.includes(activeBank.id) &&
                              idx >= 2;

                            const matchingSol = activeSolutions.find((s: any) => s.qNo === q.qNo);
                            const isRevealed = !!revealedAnswers[q.qNo];

                            return (
                              <div key={q.qNo} className="p-4 rounded-xl bg-zinc-900/90 border border-white/10">
                                <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-blue-500/15 text-blue-300 border border-blue-500/25">
                                    <Tag className="w-3 h-3" />
                                    Q{q.qNo}. [{q.source}]
                                  </span>
                                  <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-amber-300 font-bold">
                                    {q.marks}
                                  </span>
                                </div>

                                <p className={`text-sm text-gray-200 whitespace-pre-line leading-relaxed ${isLockedPreview ? "blur-xs select-none" : ""}`}>
                                  {q.questionText}
                                </p>

                                {isLockedPreview ? (
                                  <div className="mt-2 text-xs text-amber-400 font-semibold">
                                    🔒 Download PDF above to unlock Q{q.qNo}–Q{activeQuestions.length}
                                  </div>
                                ) : (
                                  <div className="mt-3 pt-2 border-t border-white/5">
                                    <button
                                      onClick={() => setRevealedAnswers({ ...revealedAnswers, [q.qNo]: !isRevealed })}
                                      className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer font-semibold"
                                    >
                                      {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                      {isRevealed ? "Hide Answer Key" : "Show Answer & Highlighted ICAI Keywords"}
                                    </button>
                                    {isRevealed && (
                                      matchingSol ? (
                                        <div className="mt-2 p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/25 text-xs text-gray-200 space-y-2">
                                          {matchingSol.provisionOrFormula && (
                                            <p className="text-blue-300 font-bold">
                                              Applicable Provision / Formula: {matchingSol.provisionOrFormula}
                                            </p>
                                          )}
                                          <p className="whitespace-pre-line leading-relaxed">
                                            {renderHighlightedKeywords(matchingSol.workingNotes)}
                                          </p>
                                          <p className="text-emerald-300 font-bold pt-1 border-t border-emerald-500/20">
                                            Final Answer: {renderHighlightedKeywords(matchingSol.finalAnswer)}
                                          </p>
                                        </div>
                                      ) : (
                                        <div className="mt-2 p-3 rounded-xl bg-white/5 text-xs text-gray-400 flex items-center gap-2">
                                          <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                                          Compiling detailed ICAI answer & working notes in background...
                                        </div>
                                      )
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })
                        : activeSolutions.length === 0 ? (
                            <div className="p-8 text-center text-xs text-gray-400 flex flex-col items-center gap-2">
                              <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
                              <span>Compiling ICAI Suggested Answers & Working Notes...</span>
                            </div>
                          ) : (
                            activeSolutions.map((s: any, idx: number) => {
                              const isLockedPreview =
                                !user.isPro &&
                                !user.isAdmin &&
                                !user.downloadedTopicIds.includes(activeBank.id) &&
                                idx >= 2;

                              return (
                                <div key={s.qNo} className="p-4 rounded-xl bg-zinc-900/90 border border-emerald-500/20">
                                  <p className="text-xs font-bold text-emerald-400 mb-1.5">Answer to Q{s.qNo}:</p>
                                  <div className={isLockedPreview ? "blur-xs select-none" : ""}>
                                    {s.provisionOrFormula && (
                                      <p className="text-xs text-blue-300 font-semibold mb-1.5">{s.provisionOrFormula}</p>
                                    )}
                                    <p className="text-xs text-gray-200 whitespace-pre-line leading-relaxed mb-2">
                                      {renderHighlightedKeywords(s.workingNotes)}
                                    </p>
                                    <p className="text-xs font-bold text-white bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-lg">
                                      Final Answer: {renderHighlightedKeywords(s.finalAnswer)}
                                    </p>
                                  </div>
                                  {isLockedPreview && (
                                    <p className="mt-2 text-xs text-amber-400 font-semibold">
                                      🔒 Download Answer Key PDF above to view complete solution
                                    </p>
                                  )}
                                </div>
                              );
                            })
                          )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* FREE SAMPLE PREVIEW MODAL FOR CA INTER NOTES */}
      <AnimatePresence>
        {samplePreviewNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.92, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-amber-500/30 rounded-3xl max-w-lg w-full p-6 shadow-2xl"
            >
              <div className="flex justify-between items-start gap-2 mb-3">
                <div>
                  <span className="text-[11px] font-bold text-amber-400 uppercase">
                    {samplePreviewNote.samplePreviewTitle}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">{samplePreviewNote.chapterTitle}</h3>
                </div>
                <button
                  onClick={() => setSamplePreviewNote(null)}
                  className="p-1 text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-black/60 border border-white/10 rounded-2xl p-4 space-y-3 text-xs sm:text-sm text-gray-200 leading-relaxed max-h-72 overflow-y-auto mb-5">
                {samplePreviewNote.sampleHighlights.map((line, i) => (
                  <p key={i} className="pb-2 border-b border-white/5 last:border-none">
                    • {renderHighlightedKeywords(line)}
                  </p>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                {user?.hasNotesAccess || user?.isPro || user?.isAdmin ? (
                  <button
                    onClick={() => {
                      const target = samplePreviewNote;
                      setSamplePreviewNote(null);
                      handleDownloadProtectedNote(target);
                    }}
                    className="flex-1 py-3 rounded-xl font-bold text-xs bg-emerald-500 text-black hover:opacity-95 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Download Full Chapter PDF
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setSamplePreviewNote(null);
                      setShowUpgradeModal(true);
                    }}
                    className="flex-1 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-amber-500 to-orange-500 text-black hover:opacity-95 cursor-pointer"
                  >
                    Unlock All {CA_INTER_NOTES.length} PDFs Whole-Time — ₹29
                  </button>
                )}

                <button
                  onClick={() => {
                    const target = samplePreviewNote;
                    setSamplePreviewNote(null);
                    handlePracticeNoteChapter(target);
                  }}
                  className="py-3 px-4 rounded-xl font-bold text-xs bg-blue-600/20 border border-blue-500/40 text-blue-300 hover:bg-blue-600/30 cursor-pointer"
                >
                  Practice This Chapter&apos;s AI Paper →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIDE DRAWER: MY GENERATED PAPERS HISTORY */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-zinc-950 border-l border-white/15 p-6 z-50 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <FolderOpen className="w-5 h-5 text-blue-400" />
                  <h3 className="font-bold text-lg">My Generated Papers</h3>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 pr-1 mt-4">
                {savedLibrary.length === 0 ? (
                  <div className="text-center py-16 text-gray-500 text-sm">
                    No generated papers saved yet.
                  </div>
                ) : (
                  savedLibrary.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setActiveBank(item);
                        setActiveSection("GENERATOR");
                        setIsDrawerOpen(false);
                      }}
                      className={`p-4 rounded-2xl border transition cursor-pointer ${
                        activeBank?.id === item.id
                          ? "bg-blue-950/30 border-blue-500/40"
                          : "bg-zinc-900/80 border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 mb-1.5">
                        <div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase bg-blue-500/20 text-blue-300">
                            {item.mode} • {item.targetMarks || 30} Marks
                          </span>
                          <h4 className="font-bold text-sm text-white mt-1.5">{item.topic}</h4>
                          <p className="text-[11px] text-gray-400">{item.level} • {item.subject}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteHistoryItem(item.id);
                          }}
                          className="text-gray-500 hover:text-red-400 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-gray-500">
                        <Clock className="w-3 h-3" /> {item.createdAt}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* FREE USER 15-SECOND ADSTERRA SPONSOR UNLOCK MODAL */}
      <AnimatePresence>
        {adGateState.open && adGateState.bankItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.92, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-blue-500/30 rounded-3xl max-w-md w-full p-6 text-center shadow-2xl"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-400">
                  Free Topic Download ({adGateState.type} PDF)
                </span>
                <button
                  onClick={() => setAdGateState({ ...adGateState, open: false })}
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-lg font-bold mb-1">Preparing Official ICAI PDF...</h3>
              <p className="text-xs text-gray-400 mb-2">
                Please wait 15 seconds for your free download, or unlock ad-free access forever.
              </p>

              <AdsterraBanner />

              <div className="mb-3">
                <button
                  type="button"
                  onClick={openRazorpayCheckout}
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 underline cursor-pointer"
                >
                  Skip Ads & Unlock All {CA_INTER_NOTES.length} Notes PDFs + AI Papers — ₹29 →
                </button>
              </div>

              {adGateState.secondsLeft > 0 ? (
                <button
                  disabled
                  className="w-full py-3.5 rounded-xl font-bold text-sm bg-white/10 text-gray-400 flex items-center justify-center gap-2 cursor-not-allowed"
                >
                  <Clock className="w-4 h-4 animate-pulse text-blue-400" />
                  Unlocking PDF in {adGateState.secondsLeft}s...
                </button>
              ) : (
                <button
                  onClick={() => {
                    const item = adGateState.bankItem!;
                    const docType = adGateState.type;
                    setAdGateState({ ...adGateState, open: false });
                    executeDownloadAfterGate(item, docType);
                  }}
                  className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:opacity-95 transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Download className="w-4 h-4" /> Download {adGateState.type} PDF Now
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ₹29 ONE-TIME PAYMENT MODAL */}
      <AnimatePresence>
        {showUpgradeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-amber-500/30 rounded-3xl max-w-md w-full p-8 text-center shadow-2xl"
            >
              <div className="w-14 h-14 bg-amber-500/15 border border-amber-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-400">
                <Crown className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold mb-1">Unlock Whole-Time Access — ₹29</h3>
              <p className="text-xs text-amber-400 font-semibold mb-4">ONE-TIME PAYMENT • LIFETIME VALIDITY</p>
              <p className="text-sm text-gray-400 mb-6">
                Pay ₹29 once to unlock all <b>{CA_INTER_NOTES.length} CA Intermediate Revision PDFs</b> across all 6 papers AND unlimited AI Question Papers forever.
              </p>

              <div className="bg-black/60 border border-white/10 rounded-2xl p-4 mb-6 text-left space-y-2 text-sm">
                <p className="flex items-center gap-2 text-emerald-400">✓ All 6 Papers CA Intermediate Revision Notes PDFs</p>
                <p className="flex items-center gap-2 text-emerald-400">✓ Unlimited Topic-Wise & Full Mock AI Papers</p>
                <p className="flex items-center gap-2 text-emerald-400">✓ Zero Ads & Zero 15-Second Wait Timer</p>
              </div>

              <button
                type="button"
                onClick={openRazorpayCheckout}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-black hover:opacity-95 transition mb-3 cursor-pointer"
              >
                <CreditCard className="w-4 h-4" /> Pay ₹29 Once via Razorpay (UPI / Card)
              </button>

              <button
                onClick={() => setShowUpgradeModal(false)}
                className="text-xs text-gray-500 hover:text-gray-300 cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
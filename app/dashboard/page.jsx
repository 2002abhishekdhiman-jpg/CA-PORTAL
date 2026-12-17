"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";

import ProfileDropdown from "@/app/components/dashboard/ProfileDropdown";
import SubscriptionModal from "@/app/components/dashboard/SubscriptionModal";

import {
  Menu,
  X,
  Lock,
  LogOut,
  Sun,
  Moon,
  Settings,
  LayoutDashboard,
  Users,
  FileText,
  DollarSign,
  CheckSquare,
  Calendar,
  Folder,
  BarChart3,
  CreditCard,
  Briefcase,
  TrendingUp,
  Home,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";
import { SidebarItem } from "@/app/components/dashboard/SidebarItem";

import { OverviewSection } from "./sections/OverviewSection";
import { ClientsSection } from "./sections/ClientsSection";
import { GstSection } from "./sections/GstSection";
import { IncomeTaxSection } from "./sections/IncomeTaxSection";
import { TdsSection } from "./sections/TdsSection";
import { RocSection } from "./sections/RocSection";
import { AccountingSection } from "./sections/AccountingSection";
import { InvoicesSection } from "./sections/InvoicesSection";
import { TasksSection } from "./sections/TasksSection";
import { MeetingsSection } from "./sections/MeetingsSection";
import { DocumentsSection } from "./sections/DocumentsSection";
import { ReportsSection } from "./sections/ReportsSection";
import { AiAssistantSection } from "./sections/AiAssistantSection";
import { SettingsSection } from "./sections/SettingsSection";

export default function DashboardPage() {
  const router = useRouter();
  const { darkMode, toggleTheme } = useTheme();

  // --------------------------------------------------
  // Dashboard State
  // --------------------------------------------------

  const [activeSection, setActiveSection] = useState("overview");

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [profileOpen, setProfileOpen] = useState(false);

  const [subscriptionOpen, setSubscriptionOpen] = useState(false);

  const [isDesktop, setIsDesktop] = useState(true);

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState(null);

  const [subscription, setSubscription] = useState({
    active: false,
    plan: "Free",
    status: "Active",
    startDate: null,
    expiryDate: null,
  });

  const [profileSaving, setProfileSaving] = useState(false);

  // --------------------------------------------------
  // Default Profile Object
  // --------------------------------------------------

  const createProfileFromUser = (userData) => {
    if (!userData) {
      return {
        name: "",
        email: "",
        phone: "",
        designation: "",
        license: "",
        firmName: "",
        firmRegistration: "",
        address: "",
        photo: "",
      };
    }

    return {
      name: userData.name || "",
      email: userData.email || "",
      phone: userData.phone || "",
      designation: userData.designation || "",
      license: userData.license || "",
      firmName: userData.firmName || "",
      firmRegistration: userData.firmRegistration || "",
      address: userData.address || "",
      photo: userData.image || userData.photo || "",
    };
  };

  // --------------------------------------------------
  // Check Desktop
  // --------------------------------------------------

  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);
    };
  }, []);

  // --------------------------------------------------
  // Fetch Logged-in User
  // --------------------------------------------------

  useEffect(() => {
    let mounted = true;

    const fetchUser = async () => {
      try {
        setLoading(true);

        const response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const data = await response.json();

        if (!mounted) return;

        if (response.ok && data?.success && data?.data) {
          const loggedInUser = data.data;

          console.log("Logged-in user:", loggedInUser);

          setUser(loggedInUser);

          // Create profile from database user
          setProfile(createProfileFromUser(loggedInUser));

          // If user already has subscription information
          // in User document, use it.
          if (loggedInUser.subscription) {
            setSubscription({
              active: Boolean(loggedInUser.subscription.active),
              plan: loggedInUser.subscription.plan || "Free",
              status:
                loggedInUser.subscription.status ||
                (loggedInUser.subscription.active
                  ? "Active"
                  : "Inactive"),
              startDate:
                loggedInUser.subscription.startDate || null,
              expiryDate:
                loggedInUser.subscription.expiryDate || null,
            });
          } else {
            // Default subscription
            setSubscription({
              active: false,
              plan: "Free",
              status: "Active",
              startDate: null,
              expiryDate: null,
            });
          }
        } else {
          console.log(
            "User not authenticated:",
            data?.message || "Unauthorized"
          );

          setUser(null);
          setProfile(null);
        }
      } catch (error) {
        console.error("Fetch user error:", error);

        if (mounted) {
          setUser(null);
          setProfile(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchUser();

    return () => {
      mounted = false;
    };
  }, []);

  // --------------------------------------------------
  // Route Protection
  // --------------------------------------------------

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth/login");
    }
  }, [user, loading, router]);

  // --------------------------------------------------
  // Update Profile
  // --------------------------------------------------
  //
  // IMPORTANT:
  // Abhi tumhare paas profile update API nahi hai.
  //
  // Isliye yahan frontend state update ho raha hai.
  //
  // Jab /api/profile ya /api/auth/me ka PUT/PATCH API
  // bana denge, isi function me DB save kar denge.
  //

  const updateProfile = async (updates) => {
    try {
      setProfileSaving(true);

      // Immediately update UI
      setProfile((previous) => ({
        ...previous,
        ...updates,
      }));

      /*
       * IMPORTANT:
       *
       * Tumhare project me abhi profile update API nahi hai.
       *
       * Isliye intentionally koi fake API call nahi ki gayi.
       *
       * Future me backend API banne ke baad:
       *
       * const response = await fetch("/api/profile", {
       *   method: "PUT",
       *   credentials: "include",
       *   headers: {
       *     "Content-Type": "application/json",
       *   },
       *   body: JSON.stringify(updates),
       * });
       *
       */

      return {
        success: true,
        message: "Profile updated",
      };
    } catch (error) {
      console.error("Profile update error:", error);

      return {
        success: false,
        message: "Failed to update profile",
      };
    } finally {
      setProfileSaving(false);
    }
  };

  // --------------------------------------------------
  // Activate Subscription
  // --------------------------------------------------
  //
  // Subscription ka DB model/API abhi nahi hai.
  // Isliye abhi sirf UI state update ho rahi hai.
  //

  const activateSubscription = async (plan) => {
    try {
      if (!plan) {
        return {
          success: false,
          message: "Invalid subscription plan",
        };
      }

      const today = new Date();

      const expiry = new Date(today);

      // Example:
      // Subscription duration = 30 days
      expiry.setDate(expiry.getDate() + 30);

      const newSubscription = {
        active: true,
        plan: plan,
        status: "Active",
        startDate: today.toISOString().slice(0, 10),
        expiryDate: expiry.toISOString().slice(0, 10),
      };

      setSubscription(newSubscription);

      return {
        success: true,
        data: newSubscription,
      };
    } catch (error) {
      console.error("Subscription activation error:", error);

      return {
        success: false,
        message: "Failed to activate subscription",
      };
    }
  };

  // --------------------------------------------------
  // Logout
  // --------------------------------------------------

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok && data?.success) {
        setUser(null);
        setProfile(null);

        router.replace("/auth/login");
      } else {
        console.error(
          "Logout failed:",
          data?.message || "Logout failed"
        );
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // --------------------------------------------------
  // Access Control
  // --------------------------------------------------

  // Filhaal sab modules accessible hain.
  // Baad me subscription ke according yahan logic laga sakte hain.
  const hasAccess = () => true;

  // --------------------------------------------------
  // Sidebar Items
  // --------------------------------------------------

  const sidebarItems = [
    {
      id: "overview",
      label: "Overview",
      icon: LayoutDashboard,
      badge: 0,
    },
    {
      id: "clients",
      label: "Clients",
      icon: Users,
      badge: 0,
    },
    {
      id: "gst",
      label: "GST",
      icon: FileText,
      badge: 0,
    },
    {
      id: "itr",
      label: "Income Tax",
      icon: Briefcase,
      badge: 0,
    },
    {
      id: "tds",
      label: "TDS",
      icon: FileText,
      badge: 0,
    },
    {
      id: "roc",
      label: "ROC",
      icon: TrendingUp,
      badge: 0,
    },
    {
      id: "accounting",
      label: "Accounting",
      icon: DollarSign,
      badge: 0,
    },
    {
      id: "invoices",
      label: "Invoices",
      icon: CreditCard,
      badge: 0,
    },
    {
      id: "tasks",
      label: "Tasks",
      icon: CheckSquare,
      badge: 0,
    },
    {
      id: "meetings",
      label: "Meetings",
      icon: Calendar,
      badge: 0,
    },
    {
      id: "documents",
      label: "Documents",
      icon: Folder,
      badge: 0,
    },
    {
      id: "reports",
      label: "Reports",
      icon: BarChart3,
      badge: 0,
    },
  ];

  // --------------------------------------------------
  // Mobile / Tablet
  // --------------------------------------------------

  if (!isDesktop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-black p-6">
        <div className="max-w-md text-center bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-8 border border-slate-200 dark:border-slate-700">
          <div className="text-6xl mb-4">💻</div>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Desktop Only
          </h2>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            CA Dashboard is designed for desktop and laptop
            screens only. Please open this dashboard on a
            larger screen.
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // Loading
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-black">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto" />

          <p className="text-slate-700 dark:text-slate-300">
            Authenticating access...
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // User Not Logged In
  // --------------------------------------------------

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-black">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-slate-700 dark:text-slate-300">
            Redirecting to login...
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // Render Active Section
  // --------------------------------------------------

  const renderContent = () => {
    if (
      activeSection !== "overview" &&
      !hasAccess(activeSection)
    ) {
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white dark:bg-black rounded-2xl p-12 shadow-lg border border-slate-200 dark:border-slate-700 text-center"
        >
          <div className="flex justify-center mb-4">
            <Lock
              size={48}
              className="text-amber-500"
            />
          </div>

          <h2 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">
            Feature Locked
          </h2>

          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Upgrade your subscription to access the{" "}
            {activeSection.toUpperCase()} module.
          </p>

          <button
            onClick={() => setSubscriptionOpen(true)}
            className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Upgrade Now
          </button>
        </motion.div>
      );
    }

    switch (activeSection) {
      case "overview":
        return <OverviewSection />;

      case "clients":
        return <ClientsSection />;

      case "gst":
        return <GstSection />;

      case "itr":
        return <IncomeTaxSection />;

      case "tds":
        return <TdsSection />;

      case "roc":
        return <RocSection />;

      case "accounting":
        return <AccountingSection />;

      case "invoices":
        return <InvoicesSection />;

      case "tasks":
        return <TasksSection />;

      case "meetings":
        return <MeetingsSection />;

      case "documents":
        return <DocumentsSection />;

      case "reports":
        return <ReportsSection />;

      case "ai":
        return <AiAssistantSection />;

      case "settings":
        return (
          <SettingsSection
            profile={
              profile || createProfileFromUser(user)
            }
            updateProfile={updateProfile}
            subscription={subscription}
            activateSubscription={activateSubscription}
            onUpgrade={() => setSubscriptionOpen(true)}
          />
        );

      default:
        return (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="bg-white dark:bg-black rounded-2xl p-12 shadow-lg border border-slate-200 dark:border-slate-700 text-center"
          >
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              {activeSection
                .charAt(0)
                .toUpperCase() +
                activeSection.slice(1)}{" "}
              section coming soon...
            </p>
          </motion.div>
        );
    }
  };

  // --------------------------------------------------
  // Main Dashboard
  // --------------------------------------------------

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-black transition-colors duration-300">
      <div className="flex">

        {/* ==================================================
            SIDEBAR
        ================================================== */}

        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{
                x: -300,
                opacity: 0,
              }}
              animate={{
                x: 0,
                opacity: 1,
              }}
              exit={{
                x: -300,
                opacity: 0,
              }}
              className="fixed left-0 top-0 h-full w-72 bg-white dark:bg-black z-40 flex flex-col justify-between border-r border-slate-200 dark:border-slate-800"
            >
              <div>

                {/* Logo */}

                <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-2">
                      <Image
                        src="/favicon.ico"
                        alt="Favicon"
                        width={30}
                        height={30}
                      />

                      <h1 className="text-2xl font-bold text-black uppercase dark:text-white">
                        Tools
                      </h1>
                    </div>

                    <button
                      onClick={() =>
                        setSidebarOpen(false)
                      }
                      className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
                    >
                      <X
                        size={20}
                        className="text-slate-700 dark:text-slate-300"
                      />
                    </button>

                  </div>
                </div>

                {/* Navigation */}

                <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-230px)] custom-scrollbar">
                  {sidebarItems.map((item) => (
                    <SidebarItem
                      key={item.id}
                      icon={item.icon}
                      label={item.label}
                      isActive={
                        activeSection === item.id
                      }
                      locked={!hasAccess(item.id)}
                      onClick={() => {
                        if (hasAccess(item.id)) {
                          setActiveSection(item.id);
                        } else {
                          setSubscriptionOpen(true);
                        }
                      }}
                      badge={item.badge}
                    />
                  ))}
                </nav>
              </div>

              {/* Bottom Actions */}

              <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">

                {/* Theme */}

                <button
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                >
                  <div className="flex items-center gap-3">
                    {darkMode ? (
                      <Sun
                        size={20}
                        className="text-yellow-400"
                      />
                    ) : (
                      <Moon
                        size={20}
                        className="text-blue-500"
                      />
                    )}

                    <span className="font-semibold text-sm">
                      {darkMode
                        ? "Light Mode"
                        : "Dark Mode"}
                    </span>
                  </div>
                </button>

                {/* Logout */}

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition font-semibold"
                >
                  <LogOut size={20} />

                  <span>Logout</span>
                </button>

              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* ==================================================
            MAIN AREA
        ================================================== */}

        <div
          className={`${
            sidebarOpen ? "ml-72" : "ml-0"
          } flex-1 flex flex-col transition-all duration-300 min-h-screen`}
        >

          {/* ==================================================
              TOP NAVBAR
          ================================================== */}

          <header className="bg-white dark:bg-black border-b border-slate-200 dark:border-slate-800 p-4 px-6 flex items-center justify-between sticky top-0 z-30">

            <div className="flex items-center gap-4">

              {!sidebarOpen && (
                <button
                  onClick={() =>
                    setSidebarOpen(true)
                  }
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
                >
                  <Menu
                    size={24}
                    className="text-slate-700 dark:text-slate-300"
                  />
                </button>
              )}

              <button
                onClick={() => router.push("/")}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
                title="Home"
              >
                <Home
                  size={22}
                  className="text-slate-700 dark:text-slate-300"
                />
              </button>

            </div>

            {/* Profile */}

            <div className="flex items-center gap-4">

              <div className="relative flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">

                <div
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() =>
                    setProfileOpen(
                      (previous) => !previous
                    )
                  }
                >

                  {profile?.photo ||
                  user?.image ? (
                    <img
                      src={
                        profile?.photo ||
                        user?.image
                      }
                      alt="Profile"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                      {(
                        profile?.name ||
                        user?.name ||
                        "U"
                      )
                        .charAt(0)
                        .toUpperCase()}
                    </div>
                  )}

                  <div className="hidden sm:block">

                    <p className="text-sm font-semibold text-black dark:text-white">
                      {profile?.name ||
                        user?.name ||
                        "User"}
                    </p>

                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {subscription?.active
                        ? `${subscription.plan} User`
                        : "CA"}
                    </p>

                  </div>

                </div>

                {profileOpen && (
                  <ProfileDropdown
                    user={{
                      ...user,
                      ...profile,
                      image:
                        profile?.photo ||
                        user?.image,
                    }}
                    isPremium={
                      Boolean(
                        subscription?.active
                      )
                    }
                    onSettings={() => {
                      setProfileOpen(false);
                      setActiveSection("settings");
                    }}
                    onSubscription={() => {
                      setProfileOpen(false);
                      setSubscriptionOpen(true);
                    }}
                    onLogout={handleLogout}
                  />
                )}

              </div>
            </div>
          </header>

          {/* ==================================================
              CONTENT
          ================================================== */}

          <main className="flex-1 p-6 overflow-y-auto custom-scrollbar">
            {renderContent()}
          </main>

        </div>
      </div>

      {/* ==================================================
          SUBSCRIPTION MODAL
      ================================================== */}

      <SubscriptionModal
        open={subscriptionOpen}
        onClose={() =>
          setSubscriptionOpen(false)
        }
        onSuccess={async (plan) => {
          const result =
            await activateSubscription(plan);

          if (result?.success) {
            setSubscriptionOpen(false);
          }
        }}
        subscription={subscription}
      />
    </div>
  );
}
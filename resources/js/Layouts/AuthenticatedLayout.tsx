import ApplicationLogo from "@/Components/ApplicationLogo";
import Dropdown from "@/Components/Dropdown";
import Navbar from "@/Components/Navbar";
import NavLink from "@/Components/NavLink";
import ResponsiveNavLink from "@/Components/ResponsiveNavLink";
import useRealtimeNotification from "@/Hooks/useRealtimeNotification";
import { Link, usePage } from "@inertiajs/react";
import { PropsWithChildren, ReactNode, useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { router } from "@inertiajs/react";
import PageLoadingOverlay from "@/Components/PageLoadingOverlay";

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const [loading, setLoading] = useState(false);
    useRealtimeNotification();

    useEffect(() => {
        const removeStart = router.on("start", (event) => {
            if (
                event.detail.visit.method === "get" &&
                !event.detail.visit.preserveState
            ) {
                setLoading(true);
            }
        });

        const removeFinish = router.on("finish", () => {
            setLoading(false);
        });

        return () => {
            removeStart();
            removeFinish();
        };
    }, []);

    const user = usePage().props.auth.user;

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#E6EDFF] via-white to-[#F3E8FF]">
            <PageLoadingOverlay show={loading} />

            <Navbar />

            {header && (
                <header className="block md:hidden bg-white shadow">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}

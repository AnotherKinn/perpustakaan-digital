// resources/js/Components/Navbar.tsx
import ApplicationLogo from "@/Components/ApplicationLogo";
import NavLink from "@/Components/NavLink";
import ResponsiveNavLink from "@/Components/ResponsiveNavLink";
import { Link, router, usePage } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import NavbarSiswa from "./Navbar/NavbarSiswa";
import NavbarPetugas from "./Navbar/NavbarPetugas";
import { FaSignOutAlt, FaUser, FaBook } from "react-icons/fa";
import NavbarAdmin from "./Navbar/NavbarAdmin";
import { FaBell } from "react-icons/fa";

type DropdownItem = {
    label?: string;
    route: string;
    icon?: JSX.Element;
};

const DROPDOWN_MENU: Record<string, DropdownItem[]> = {
    siswa: [
        {
            label: "Profil Saya",
            route: "siswa.profil-saya",
            icon: <FaUser className="mr-2 text-gray-500" />,
        },
    ],
    petugas: [
        {
            label: "Profil",
            route: "petugas.profil",
            icon: <FaUser className="mr-2 text-gray-500" />,
        },
    ],
    admin: [],
};

export default function Navbar() {
    const user = usePage().props.auth.user;
    // console.log(DROPDOWN_MENU

    // )

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    // === Profil Dropdown Logic ===
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        router.post(route("logout"));
    };

    return (
        <nav className="bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 justify-between items-center">
                    {/* === KIRI: Logo + Nama Aplikasi === */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="p-1.5 rounded-md">
                                <img
                                    src="/assets/logo-e-pustaka.png"
                                    alt="Logo E-Pustaka"
                                    className="w-16 h-16"
                                />
                            </div>
                            <span className="font-bold text-gray-800 hidden md:block">
                                E-Pustaka
                            </span>
                        </Link>
                    </div>

                    {/* === TENGAH: Menu Navigasi (Siswa / Petugas) === */}
                    <div className="hidden sm:flex items-center justify-center flex-1 gap-6">
                        {user.role === "siswa" && <NavbarSiswa />}
                        {user.role === "petugas" && <NavbarPetugas />}
                        {user.role === "admin" && <NavbarAdmin />}
                    </div>

                    {/* === KANAN: Profil Dropdown === */}

                    {/* === KANAN: Notifikasi + Profil === */}
                    <div className="flex items-center gap-6">
                        {/* Notifikasi */}
                        <Link
                            href={route("notifikasi.index")}
                            className="relative text-gray-600 hover:text-gray-800"
                            title="Notifikasi"
                        >
                            <FaBell className="text-xl" />
                        </Link>

                        {/* Profil */}
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className="flex items-center space-x-2 focus:outline-none"
                                aria-label="User menu"
                            >
                                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-medium">
                                    {/* {user.name} // charAt(0).toUpperCase() */}
                                    {user.nama.charAt(0).toUpperCase()}
                                </div>
                               {/* <span className="hidden md:block text-sm font-medium text-gray-700">
                                    {user.nama}
                                </span> */}
                            </button>

                            {/* Dropdown */}
                            {dropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50 border border-gray-200">
                                    {DROPDOWN_MENU[user.role]?.length > 0 &&
                                        DROPDOWN_MENU[user.role].map(
                                            (item, index) => (
                                                <Link
                                                    key={index}
                                                    href={route(item.route)}
                                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                                                >
                                                    {item.icon}
                                                    {item.label}
                                                </Link>
                                            ),
                                        )}

                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                                    >
                                        <FaSignOutAlt className="mr-2 text-gray-500" />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* === Hamburger (Mobile) === */}
                    <button
                        className="sm:hidden ml-4"
                        onClick={() =>
                            setShowingNavigationDropdown(
                                !showingNavigationDropdown,
                            )
                        }
                    >
                        <svg
                            className="h-6 w-6 text-gray-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {showingNavigationDropdown ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* === Mobile Menu === */}
            {showingNavigationDropdown && (
                <div className="sm:hidden bg-white border-t">
                    {user.role === "siswa" ? (
                        <>
                            <ResponsiveNavLink
                                href={route("dashboard.siswa")}
                                active={route().current("dashboard.siswa")}
                            >
                                Dashboard
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                href={route("siswa.buku-saya")}
                                active={route().current("siswa.buku-saya")}
                            >
                                Buku Saya
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                href={route("siswa.daftar-buku")}
                                active={route().current("siswa.daftar-buku")}
                            >
                                Katalog Buku
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                href={route("siswa.riwayat-peminjaman")}
                                active={route().current(
                                    "siswa.riwayat-peminjaman",
                                )}
                            >
                                Riwayat Peminjaman
                            </ResponsiveNavLink>
                        </>
                    ) : (
                        // Menu mobile untuk petugas (opsional)
                        <>
                            <ResponsiveNavLink
                                href={route("dashboard.petugas")}
                                active={route().current("dashboard.petugas")}
                            >
                                Dashboard
                            </ResponsiveNavLink>
                            {/* Tambahkan menu lain jika perlu */}
                        </>
                    )}

                    <div className="border-t border-gray-200 px-4 py-3">
                        <div className="text-sm font-medium text-gray-800">
                            {user.nama}
                        </div>
                        <div className="text-xs text-gray-500">
                            {user.email}
                        </div>
                        <button
                            onClick={handleLogout}
                            className="mt-2 w-full text-left text-sm text-red-600 hover:text-red-800"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}

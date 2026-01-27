// resources/js/Components/Navbar/NavbarPetugas.tsx
import NavLink from "@/Components/NavLink";
import {
    FaHome,
    FaUsers,
    FaTags,
    FaBook,
    FaClipboardCheck,
    FaHistory,
    FaSignOutAlt,
    FaChevronDown,
} from "react-icons/fa";

export default function NavbarAdmin() {
    return (
        <div className="flex items-center justify-between w-full">
            {/* Logo + Menu Items */}
            <div className="flex items-center space-x-6">
                {/* Menu Items */}
                <div className="flex space-x-6 whitespace-nowrap ml-10">
                    {/* Dashboard */}
                    <NavLink
                        href={route("dashboard.petugas")}
                        active={route().current("dashboard.petugas")}
                        className="text-sm font-medium"
                    >
                        Dashboard
                    </NavLink>

                    {/* === Manajemen Data (Dropdown Ke Bawah) === */}
                    <div className="relative group">
                        <button className="flex items-center translate-y-1 text-sm font-medium text-gray-700 hover:text-gray-900">
                            Manajemen Data
                            <FaChevronDown className="ml-1 text-xs" />
                        </button>

                        {/* Dropdown Menu - Muncul ke bawah */}
                        {/* Dropdown Menu - Muncul ke bawah */}
                        <div
                            className="
                                absolute left-0 top-full mt-2
                                w-48
                                bg-white rounded-lg shadow-lg
                                border border-gray-200
                                flex flex-col
                                opacity-0 invisible
                                group-hover:opacity-100 group-hover:visible
                                translate-y-1 group-hover:translate-y-0
                                transition-all duration-200 ease-out
                                z-50
                            "
                             >
                             <NavLink
                                href={route("admin.data-petugas")}
                                active={route().current("admin.data-petugas")}
                                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                Data Petugas
                            </NavLink>

                            <NavLink
                                href={route("admin.data-siswa")}
                                active={route().current("admin.data-siswa")}
                                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                Data Siswa
                            </NavLink>

                            <NavLink
                                href={route("admin.data-walikelas")}
                                active={route().current(
                                    "admin.data-walikelas"
                                )}
                                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                Data Walikelas
                            </NavLink>

                            <NavLink
                                href={route("admin.data-kategori")}
                                active={route().current(
                                    "admin.data-kategori"
                                )}
                                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                Data Kategori
                            </NavLink>

                            <NavLink
                                href={route("admin.data-buku")}
                                active={route().current("admin.data-buku")}
                                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                Data Buku
                            </NavLink>

                            <NavLink
                                href={route("admin.data-kelas")}
                                active={route().current("admin.data-kelas")}
                                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                Data Kelas
                            </NavLink>

                            <NavLink
                                href={route("admin.data-jurusan")}
                                active={route().current("admin.data-jurusan")}
                                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                Data Jurusan
                            </NavLink>
                        </div>
                    </div>

                    {/* Validasi Peminjaman */}
                    <NavLink
                        href={route("admin.verifikasi-buku")}
                        active={route().current("admin.verifikasi-buku")}
                        className="text-sm font-medium"
                    >
                        Verifikasi Data Buku
                    </NavLink>

                    {/* Riwayat Peminjaman */}
                    <NavLink
                        href={route("admin.riwayat-peminjaman")}
                        active={route().current("admin.riwayat-peminjaman")}
                        className="text-sm font-medium"
                    >
                        Riwayat Peminjaman
                    </NavLink>
                </div>
            </div>
        </div>
    );
}

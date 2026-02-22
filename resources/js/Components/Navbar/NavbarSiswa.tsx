// resources/js/Components/Navbar/NavbarSiswa.tsx
import NavLink from "@/Components/NavLink";

export default function NavbarSiswa() {
    return (
        <>
            <NavLink href={route("dashboard.siswa")} active={route().current("dashboard.siswa")}>
                Dashboard
            </NavLink>
            <NavLink href={route("siswa.buku-saya")} active={route().current("siswa.buku-saya")}>
                Buku Saya
            </NavLink>
            <NavLink href={route("siswa.daftar-buku")} active={route().current("siswa.daftar-buku")}>
                Katalog Buku
            </NavLink>
             <NavLink href={route("siswa.e-book")} active={route().current("siswa.e-book")}>
                Katalog E-Book
            </NavLink>
            <NavLink href={route("siswa.riwayat-peminjaman")} active={route().current("siswa.riwayat-peminjaman")}>
                Riwayat Peminjaman
            </NavLink>
        </>
    );
}

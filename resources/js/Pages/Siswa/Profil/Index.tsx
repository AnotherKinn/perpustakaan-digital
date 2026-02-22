// resources/js/Pages/Siswa/Profil.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import {
    FaUser,
    FaEdit,
    FaBook,
    FaGraduationCap,
    FaPhone,
    FaTransgender,
    FaStar,
    FaCrown,
    FaMedal,
    FaTrophy,
} from "react-icons/fa";
import DashboardFooter from "@/Components/Footer";
import Footer from "@/Components/Footer";
import { useState } from "react";
import { getInitialName } from "@/utils/getInitialName";

type DataProfilSiswa = {
    id: number;
    nisn: string;
    nama: string;
    point: number | null;
    foto_profil: string;
    kelas: string;
    jurusan: string;
    jenis_kelamin: string;
    nomor_telepon: string;
    walikelas: string;
    total_peminjaman: number;
};

type ProfilProps = {
    dataProfil: DataProfilSiswa;
};

export default function ProfilSiswa({ dataProfil }: ProfilProps) {
    console.log(dataProfil);

    // Dummy data for dataProfil profile
    // const dataProfil = {
    //     name: "Aji Pamungkas",
    //     nisn: "0861231765",
    //     point: 100,
    //     photoUrl: "https://via.placeholder.com/150/60A5FA/FFFFFF?text=Aji+P",
    //     class: "11 PPLG 2",
    //     major: "PPLG",
    //     gender: "Laki-laki",
    //     phone: "082329453188",
    //     homeroomTeacher: "Hermansyah, S.Kom",
    //     totalBooksBorrowed: 10,
    // };

    // Badge logic based on point
    const getBadge = (point: number) => {
        if (point >= 200) {
            return {
                name: "Super Reader",
                icon: <FaCrown className="text-yellow-500" />,
                color: "bg-yellow-100 text-yellow-800",
            };
        } else if (point >= 150) {
            return {
                name: "Pembaca Hebat",
                icon: <FaTrophy className="text-orange-500" />,
                color: "bg-orange-100 text-orange-800",
            };
        } else if (point >= 100) {
            return {
                name: "Pembaca Rajin",
                icon: <FaMedal className="text-blue-500" />,
                color: "bg-blue-100 text-blue-800",
            };
        } else if (point >= 50) {
            return {
                name: "Pembaca Aktif",
                icon: <FaStar className="text-green-500" />,
                color: "bg-green-100 text-green-800",
            };
        } else {
            return {
                name: "Pembaca Baru",
                icon: <FaBook className="text-gray-500" />,
                color: "bg-gray-100 text-gray-800",
            };
        }
    };

    const badge = getBadge(dataProfil.point || 0);

    return (
        <AuthenticatedLayout>
            <Head title="Profil Saya" />

            <div className="p-6 bg-[#002A8C] min-h-screen">
                {/* Back */}
                <Link
                    href={route("dashboard.siswa")}
                    className="text-white flex items-center gap-2 mb-4"
                >
                    ← Kembali
                </Link>

                {/* Profile Header Card */}
                <div className="bg-white rounded-xl p-6 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center gap-4">
                        {dataProfil.foto_profil ? (
                            <img
                                src={`/storage/${dataProfil.foto_profil}`}
                                alt={dataProfil.nama}
                                className="w-24 h-24 rounded-full object-cover border border-[#002A8C]"
                            />
                        ) : (
                            <div className="w-20 h-20 rounded-full bg-[#002A8C] flex items-center justify-center text-white text-2xl font-semibold">
                                {getInitialName(dataProfil.nama)}
                            </div>
                        )}

                        <div>
                            <h2 className="text-lg font-semibold">
                                {dataProfil.nama}
                            </h2>
                            <p className="text-sm text-gray-600">
                                NISN : {dataProfil.nisn}
                            </p>

                            <div className="flex items-center gap-3 mt-2 text-sm">
                                <span
                                    className={`px-3 flex gap-3 items-center py-1 rounded-full ${badge.color}`}
                                >
                                    {badge.icon} {badge.name}
                                </span>
                                <span>• {dataProfil.point ?? 0} Point</span>
                            </div>
                        </div>
                    </div>

                    <Link
                        href={route("siswa.edit-profil")}
                        className="bg-[#002A8C] text-white px-4 py-2 rounded-lg text-sm text-center"
                    >
                        Edit Profile
                    </Link>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {/* Data Diri */}
                    <div className="bg-white rounded-xl p-6">
                        <h3 className="font-semibold mb-4">Data Diri</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex">
                                <span className="w-40 text-gray-500">
                                    Kelas
                                </span>
                                <span>: {dataProfil.kelas}</span>
                            </div>
                            <div className="flex">
                                <span className="w-40 text-gray-500">
                                    Jurusan
                                </span>
                                <span>: {dataProfil.jurusan}</span>
                            </div>
                            <div className="flex">
                                <span className="w-40 text-gray-500">
                                    Jenis Kelamin
                                </span>
                                <span>: {dataProfil.jenis_kelamin}</span>
                            </div>
                            <div className="flex">
                                <span className="w-40 text-gray-500">
                                    No. Handphone
                                </span>
                                <span>: {dataProfil.nomor_telepon}</span>
                            </div>
                        </div>
                    </div>

                    {/* Informasi Tambahan */}
                    <div className="bg-white rounded-xl p-6">
                        <h3 className="font-semibold mb-4">
                            Informasi Tambahan
                        </h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex">
                                <span className="w-40 text-gray-500">
                                    Walikelas
                                </span>
                                <span>: {dataProfil.walikelas}</span>
                            </div>
                            <div className="flex">
                                <span className="w-40 text-gray-500">
                                    Total Buku Dipinjam
                                </span>
                                <span>
                                    : {dataProfil.total_peminjaman ?? 0} Buku
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Note */}
                <div className="bg-[#002A8C] text-white text-center text-sm mt-10 p-6 rounded-xl">
                    Halaman ini menampilkan informasi akun dan aktivitas Anda
                    dalam sistem. Pastikan data pribadi selalu diperbarui agar
                    layanan berjalan optimal.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

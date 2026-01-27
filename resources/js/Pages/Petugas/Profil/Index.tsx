// resources/js/Pages/Siswa/Profil.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { FaUser, FaEdit, FaBook, FaGraduationCap, FaPhone, FaTransgender, FaStar, FaCrown, FaMedal, FaTrophy } from 'react-icons/fa';
import DashboardFooter from '@/Components/Footer';
import Footer from '@/Components/Footer';
import { useState } from 'react';

type DataProfilSiswa = {
    id: number;
    nisn: string;
    nama: string;
    point: number;
    foto_profil: string;
    kelas: string;
    jurusan: string;
    jenis_kelamin: string;
    nomor_telepon: string;
    walikelas: string;
    total_peminjaman: number;
}

type ProfilProps = {
    dataProfil: DataProfilSiswa[];
}

export default function ProfilPetugas({ dataProfil }: ProfilProps) {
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
            return { name: "Super Reader", icon: <FaCrown className="text-yellow-500" />, color: "bg-yellow-100 text-yellow-800" };
        } else if (point >= 150) {
            return { name: "Pembaca Hebat", icon: <FaTrophy className="text-orange-500" />, color: "bg-orange-100 text-orange-800" };
        } else if (point >= 100) {
            return { name: "Pembaca Rajin", icon: <FaMedal className="text-blue-500" />, color: "bg-blue-100 text-blue-800" };
        } else if (point >= 50) {
            return { name: "Pembaca Aktif", icon: <FaStar className="text-green-500" />, color: "bg-green-100 text-green-800" };
        } else {
            return { name: "Pembaca Baru", icon: <FaBook className="text-gray-500" />, color: "bg-gray-100 text-gray-800" };
        }
    };

    const badge = getBadge(dataProfil[0].point);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Profil Saya
                </h2>
            }
        >
            <Head title="Profil Saya" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaUser className="text-indigo-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">Profil Saya</h1>
                </div>

                {/* Profile Card */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                    <div className="flex flex-col sm:flex-row gap-6 items-start">
                        {/* Photo & Info */}
                        <div className="relative">
                            <img
                                src={dataProfil[0].foto_profil}
                                alt={dataProfil[0].nama}
                                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                            />
                            <Link href={route('siswa.edit-profil')} className="absolute bottom-0 right-0 bg-white p-1 rounded-full shadow-md hover:bg-gray-50 transition">
                                <FaEdit className="text-gray-600 text-xs" />
                            </Link>
                        </div>

                        <div className="flex-1">
                            <h2 className="text-xl font-bold text-gray-800">{dataProfil[0].nama}</h2>
                            <p className="text-gray-600">NISN: {dataProfil[0].nisn}</p>

                            {/* point Badge */}
                            <div className="mt-3 flex items-center space-x-2">
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${badge.color}`}>
                                    {badge.icon}
                                    <span className="ml-1">{badge.name}</span>
                                </span>
                                <span className="text-sm text-gray-600">• {dataProfil[0].point} Point</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Data Diri Section */}
                <div className="mb-8">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4">Data Diri</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <div className="flex items-center space-x-2">
                                <FaGraduationCap className="text-gray-500" />
                                <span className="text-sm text-gray-600">Kelas</span>
                            </div>
                            <p className="font-medium text-gray-800">{dataProfil[0].kelas}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <div className="flex items-center space-x-2">
                                <FaBook className="text-gray-500" />
                                <span className="text-sm text-gray-600">Jurusan</span>
                            </div>
                            <p className="font-medium text-gray-800">{dataProfil[0].jurusan}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <div className="flex items-center space-x-2">
                                <FaTransgender className="text-gray-500" />
                                <span className="text-sm text-gray-600">Jenis Kelamin</span>
                            </div>
                            <p className="font-medium text-gray-800">{dataProfil[0].jenis_kelamin}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <div className="flex items-center space-x-2">
                                <FaPhone className="text-gray-500" />
                                <span className="text-sm text-gray-600">No. Handphone</span>
                            </div>
                            <p className="font-medium text-gray-800">{dataProfil[0].nomor_telepon}</p>
                        </div>
                    </div>
                </div>

                {/* Informasi Tambahan */}
                <div className="mb-8">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4">Informasi Tambahan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <div className="flex items-center space-x-2">
                                <FaGraduationCap className="text-blue-500" />
                                <span className="text-sm text-blue-700">Wali Kelas</span>
                            </div>
                            <p className="font-medium text-blue-800">{dataProfil[0].walikelas}</p>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg">
                            <div className="flex items-center space-x-2">
                                <FaBook className="text-green-500" />
                                <span className="text-sm text-green-700">Total Buku Dipinjam</span>
                            </div>
                            {
                                dataProfil[0].total_peminjaman === null ? (
                                    <p className="font-medium text-green-800">0</p>
                                ) : (
                                    <p className="font-medium text-green-800">{dataProfil[0].total_peminjaman}</p>
                                )
                            }
                        </div>
                    </div>
                </div>

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Perbarui profilmu secara berkala untuk memastikan data selalu akurat.
                </div>
            </div>

            {/* Footer */}
            <Footer />
        </AuthenticatedLayout>
    );
}

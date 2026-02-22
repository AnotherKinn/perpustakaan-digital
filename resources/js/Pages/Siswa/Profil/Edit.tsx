import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { FaSave, FaTimes, FaImage } from "react-icons/fa";
import Footer from "@/Components/Footer";
import { getInitialName } from "@/utils/getInitialName";

// ==================
// TYPE DEFINITIONS
// ==================
type Kelas = {
    id: number;
    nama_kelas: string;
};

type Jurusan = {
    id: number;
    nama_jurusan: string;
};

interface FormData {
    id: number;
    nama: string;
    nisn: string;
    nomor_telepon: string;
    kelas_id: number;
    jurusan_id: number;
    jenis_kelamin: string;
    tanggal_lahir: string;
    foto_profil: string | File | null;
    password: string;
    point: number;
    total_peminjaman: number;
    walikelas: string;
}

interface PropsProfil {
    profil: FormData;
    kelas: Kelas[];
    jurusan: Jurusan[];
}

// ==================
// COMPONENT
// ==================
export default function EditProfil({ profil, kelas, jurusan }: PropsProfil) {
    const [formData, setFormData] = useState({
        ...profil,
        password: "",
    });

    const [previewPhoto, setPreviewPhoto] = useState<string | null>(
        typeof profil.foto_profil === "string"
            ? `/storage/${profil.foto_profil}`
            : null,
    );

    useEffect(() => {}, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFormData((prev) => ({
            ...prev,
            foto_profil: file,
        }));

        const reader = new FileReader();
        reader.onloadend = () => {
            setPreviewPhoto(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const formPayload = new FormData();
        formPayload.append("nama", formData.nama);
        formPayload.append("jenis_kelamin", formData.jenis_kelamin);
        formPayload.append("tanggal_lahir", formData.tanggal_lahir);
        formPayload.append("nomor_telepon", formData.nomor_telepon);
        formPayload.append("kelas_id", String(formData.kelas_id));
        formPayload.append("jurusan_id", String(formData.jurusan_id));

        if (formData.password) {
            formPayload.append("password", formData.password);
        }

        if (formData.foto_profil instanceof File) {
            formPayload.append("foto_profil", formData.foto_profil);
        }

        router.put(route("siswa.update-profil"), formPayload, {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Edit Profil" />

            {/* ================== */}
            {/* MAIN SECTION */}
            {/* ================== */}
            <div className="bg-[#fff] py-12">
                <div className="max-w-6xl bg-[#002A8C] mx-auto px-4 rounded-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl">
                        {/* LEFT PANEL */}
                        <div className="hidden md:flex flex-col justify-between p-10 text-white">
                            <div>
                                <Link
                                    href={route("siswa.profil-saya")}
                                    className="text-sm opacity-80 hover:underline"
                                >
                                    ← Kembali
                                </Link>

                                <h1 className="mt-6 text-3xl font-bold leading-tight">
                                    Edit Profil
                                    <br />
                                    Siswa
                                </h1>

                                <p className="mt-4 text-sm text-white/80 leading-relaxed">
                                    Lengkapi data diri dengan benar agar proses
                                    peminjaman buku berjalan lancar dan sesuai
                                    dengan data akademik.
                                </p>
                            </div>

                            <p className="text-xs opacity-60">
                                E-Pustaka • Sistem Informasi Perpustakaan
                            </p>
                        </div>

                        {/* RIGHT PANEL */}
                        <div className="bg-gray-100 p-8 my-4 md:p-10 rounded-xl">
                            <form onSubmit={handleSubmit} className="space-y-8">
                                {/* FOTO PROFIL */}
                                <div className="bg-white rounded-xl shadow p-6">
                                    <h3 className="font-semibold text-lg text-gray-800 mb-4">
                                        Foto Profil
                                    </h3>

                                    <div className="flex flex-col sm:flex-row items-center gap-6">
                                        <div className="relative">
                                            {previewPhoto ? (
                                                <img
                                                    src={previewPhoto}
                                                    className="w-24 h-24 rounded-full object-cover border-2 border-[#002A8C]"
                                                />
                                            ) : (
                                                <div className="w-24 h-24 rounded-full bg-[#002A8C] flex items-center justify-center text-white text-3xl font-semibold">
                                                    {getInitialName(
                                                        formData.nama,
                                                    )}
                                                </div>
                                            )}

                                            <label className="absolute -bottom-1 -right-1 bg-white p-2 rounded-full shadow cursor-pointer">
                                                <FaImage className="text-gray-600 text-sm" />
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={handlePhotoChange}
                                                />
                                            </label>
                                        </div>

                                        <p className="text-sm text-gray-600 text-center sm:text-left">
                                            Unggah foto profil terbaru kamu.
                                            <br />
                                            Format JPG / PNG (maks. 2MB).
                                        </p>
                                    </div>
                                </div>

                                {/* DATA DIRI */}
                                <div className="bg-white rounded-xl shadow p-6">
                                    <h3 className="font-semibold text-lg text-gray-800 mb-4">
                                        Data Diri
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">
                                                Nama Lengkap
                                            </label>
                                            <input
                                                type="text"
                                                name="nama"
                                                value={formData.nama}
                                                onChange={handleChange}
                                                className="w-full px-3 py-2 border rounded-lg"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">
                                                NISN
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.nisn}
                                                readOnly
                                                className="w-full px-3 py-2 border rounded-lg bg-gray-100"
                                            />
                                            <p className="text-xs text-gray-500 mt-1">
                                                NISN tidak bisa diubah.
                                            </p>
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">
                                                No. Handphone
                                            </label>
                                            <input
                                                type="text"
                                                name="nomor_telepon"
                                                value={formData.nomor_telepon}
                                                onChange={handleChange}
                                                className="w-full px-3 py-2 border rounded-lg"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">
                                                Password Baru (Opsional)
                                            </label>
                                            <input
                                                type="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                className="w-full px-3 py-2 border rounded-lg"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">
                                                Kelas
                                            </label>
                                            <select
                                                name="kelas_id"
                                                value={formData.kelas_id}
                                                onChange={handleChange}
                                                className="w-full px-3 py-2 border rounded-lg"
                                            >
                                                <option value="">
                                                    Pilih Kelas
                                                </option>
                                                {kelas.map((k) => (
                                                    <option
                                                        key={k.id}
                                                        value={k.id}
                                                    >
                                                        {k.nama_kelas}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">
                                                Jurusan
                                            </label>
                                            <select
                                                name="jurusan_id"
                                                value={formData.jurusan_id}
                                                onChange={handleChange}
                                                className="w-full px-3 py-2 border rounded-lg"
                                            >
                                                <option value="">
                                                    Pilih Jurusan
                                                </option>
                                                {jurusan.map((j) => (
                                                    <option
                                                        key={j.id}
                                                        value={j.id}
                                                    >
                                                        {j.nama_jurusan}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">
                                                Tanggal Lahir
                                            </label>
                                            <input
                                                type="date"
                                                name="tanggal_lahir"
                                                value={formData.tanggal_lahir}
                                                onChange={handleChange}
                                                className="w-full px-3 py-2 border rounded-lg"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">
                                                Jenis Kelamin
                                            </label>
                                            <select
                                                name="jenis_kelamin"
                                                value={formData.jenis_kelamin}
                                                onChange={handleChange}
                                                className="w-full px-3 py-2 border rounded-lg"
                                            >
                                                <option value="">
                                                    Pilih Jenis Kelamin
                                                </option>
                                                <option value="Laki-laki">
                                                    Laki-laki
                                                </option>
                                                <option value="Perempuan">
                                                    Perempuan
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* ACTION */}
                                <div className="flex justify-end gap-4">
                                    <button
                                        type="button"
                                        onClick={() => window.history.back()}
                                        className="px-5 py-2 border rounded-lg flex items-center"
                                    >
                                        <FaTimes className="mr-2" /> Batal
                                    </button>

                                    <button
                                        type="submit"
                                        className="px-5 py-2 bg-[#002A8C] text-white rounded-lg flex items-center"
                                    >
                                        <FaSave className="mr-2" /> Simpan
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

// resources/js/Pages/Siswa/EditProfil.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import {
    FaUser,
    FaSave,
    FaTimes,
    FaImage,
    FaPhone,
    FaTransgender,
    FaCalendarAlt,
    FaGraduationCap,
} from "react-icons/fa";
import Footer from "@/Components/Footer";
import { getInitialName } from "@/utils/getInitialName";

// Tipe untuk Kelas dan Jurusan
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

export default function EditProfil({ profil, kelas, jurusan }: PropsProfil) {
    // State form
    const [formData, setFormData] = useState({
        ...profil,
        password: "",
    });

    const [previewPhoto, setPreviewPhoto] = useState<FormData>(
        formData
    );

    // Cari nama kelas & jurusan untuk tampilan awal (opsional)
    const [kelasNama, setKelasNama] = useState<string>("");
    const [jurusanNama, setJurusanNama] = useState<string>("");

    useEffect(() => {
        const kelasAwal = kelas.find((k) => k.id === profil.kelas_id);
        const jurusanAwal = jurusan.find((j) => j.id === profil.jurusan_id);
        setKelasNama(kelasAwal?.nama_kelas || "");
        setJurusanNama(jurusanAwal?.nama_jurusan || "");
    }, [profil.kelas_id, profil.jurusan_id, kelas, jurusan]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        setPreviewPhoto(reader.result as string);
    };
    reader.readAsDataURL(file);

    setFormData(prev => ({
        ...prev,
        foto_profil: file,
    }));
};


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const formPayload = new FormData();

        // ✅ Gunakan state formData (bukan props profil)
        formPayload.append("nama", formData.nama);
        formPayload.append("jenis_kelamin", formData.jenis_kelamin);
        formPayload.append("tanggal_lahir", formData.tanggal_lahir);
        formPayload.append("nomor_telepon", formData.nomor_telepon);
        formPayload.append("kelas_id", String(formData.kelas_id));
        formPayload.append("jurusan_id", String(formData.jurusan_id));

        // ✅ Jika ada password, kirim juga
        if (formData.password) {
            formPayload.append("password", formData.password);
        }

        // ✅ Append file jika ada
        const fileInput = document.querySelector(
            'input[name="foto_profil"]'
        ) as HTMLInputElement;
        if (fileInput?.files?.[0]) {
            formPayload.append("foto_profil", fileInput.files[0]);
        }

        router.put(route("siswa.update-profil"), formPayload, {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Edit Profil
                </h2>
            }
        >
            <Head title="Edit Profil" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaUser className="text-green-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">
                        Edit Profil
                    </h1>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Foto Profil */}
                    <div className="mb-8 bg-white rounded-xl shadow-lg p-6">
                        <h3 className="font-semibold text-lg text-gray-800 mb-4">
                            Foto Profil
                        </h3>
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border">
                                {previewPhoto ? (
                                    <img
                                        src={previewPhoto}
                                        alt="Foto Profil"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-3xl font-semibold text-gray-600">
                                        {getInitialName(formData.nama)}
                                    </span>
                                )}
                            </div>

                            <p className="text-gray-600 text-sm text-center sm:text-left">
                                Unggah foto profil terbaru kamu. Format: JPG,
                                PNG (max 2MB).
                            </p>
                        </div>
                    </div>

                    {/* Form Data Diri */}
                    <div className="mb-8 bg-white rounded-xl shadow-lg p-6">
                        <h3 className="font-semibold text-lg text-gray-800 mb-4">
                            Data Diri
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Nama */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    name="nama"
                                    value={formData.nama}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>

                            {/* NISN */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    NISN
                                </label>
                                <input
                                    type="text"
                                    name="nisn"
                                    value={formData.nisn}
                                    readOnly
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                                />
                                <p className="mt-1 text-xs text-gray-500">
                                    NISN tidak bisa diubah.
                                </p>
                            </div>

                            {/* No. HP */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    No. Handphone
                                </label>
                                <input
                                    type="text"
                                    name="nomor_telepon"
                                    value={formData.nomor_telepon}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Password Baru (Opsional)
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                                <p className="mt-1 text-xs text-gray-500">
                                    Biarkan kosong jika tidak ingin mengganti
                                    password.
                                </p>
                            </div>

                            {/* Kelas */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Kelas
                                </label>
                                <select
                                    name="kelas_id"
                                    value={formData.kelas_id}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                    <option value="">Pilih Kelas</option>
                                    {kelas.map((k) => (
                                        <option key={k.id} value={k.id}>
                                            {k.nama_kelas}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Jurusan */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Jurusan
                                </label>
                                <select
                                    name="jurusan_id"
                                    value={formData.jurusan_id}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                    <option value="">Pilih Jurusan</option>

                                    {jurusan.map((j) => (
                                        <option key={j.id} value={j.id}>
                                            {j.nama_jurusan}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Jenis Kelamin */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Jenis Kelamin
                                </label>
                                <select
                                    name="jenis_kelamin"
                                    value={formData.jenis_kelamin}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                    <option value="">
                                        Pilih Jenis Kelamin
                                    </option>
                                    <option value="Laki-laki">Laki-laki</option>
                                    <option value="Perempuan">Perempuan</option>
                                </select>
                            </div>

                            {/* Tanggal Lahir */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tanggal Lahir
                                </label>
                                <input
                                    type="date"
                                    name="tanggal_lahir"
                                    value={formData.tanggal_lahir}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-end">
                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition flex items-center"
                        >
                            <FaTimes className="mr-2" /> Batal
                        </button>
                        <button
                            type="submit"
                            className="px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center"
                        >
                            <FaSave className="mr-2" /> Simpan Perubahan
                        </button>
                    </div>
                </form>

                <div className="mt-8 text-center text-sm text-gray-500">
                    Pilih kelas dan jurusan yang sesuai dengan data akademikmu.
                </div>
            </div>

            <Footer />
        </AuthenticatedLayout>
    );
}

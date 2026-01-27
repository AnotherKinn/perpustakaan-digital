// resources/js/Pages/Siswa/Peminjaman/Create.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { FormEvent, useState } from "react";
import { FaBook, FaUser, FaCalendarAlt, FaSave, FaTimes } from "react-icons/fa";

type Siswa = {
    id: number;
    nama: string;
    username: string;
    kelas: string;
};

type Buku = {
    id: number;
    judul: string;
    penulis: string;
    cover: string | null;
    stok: number;
};

type Props = {
    siswa: Siswa;
    buku: Buku;
};

export default function FormPeminjaman({ siswa, buku }: Props) {
    const [jumlah, setJumlah] = useState<number>(1);
    const [tanggalPengembalian, setTanggalPengembalian] = useState<string>("");

    // Hitung tanggal jatuh tempo default (14 hari dari sekarang)
    const getDefaultDueDate = () => {
        const today = new Date();
        const dueDate = new Date(today);
        dueDate.setDate(today.getDate() + 1);
        return dueDate.toISOString().split("T")[0]; // Format: YYYY-MM-DD
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (jumlah > buku.stok) {
            alert(`Stok buku hanya tersedia ${buku.stok} eksemplar.`);
            return;
        }

        const formData = new FormData();
        formData.append("buku_id", buku.id.toString());
        formData.append("jumlah", jumlah.toString());
        formData.append(
            "tanggal_pengembalian",
            tanggalPengembalian || getDefaultDueDate()
        );

        router.post(route("siswa.peminjaman.store"), formData, {
            forceFormData: true,
            onSuccess: () => {
                // Opsional: redirect ke halaman "Buku Saya"
            },
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Form Peminjaman Buku
                </h2>
            }
        >
            <Head title="Pinjam Buku" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaBook className="text-blue-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">
                        Form Peminjaman
                    </h1>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <form onSubmit={handleSubmit}>
                        {/* Data Siswa */}
                        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                                <FaUser className="text-blue-600 mr-2" />
                                Data Siswa
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                <div>
                                    <p className="text-gray-600">Nama</p>
                                    <p className="font-medium">{siswa.nama}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">NISN</p>
                                    <p className="font-medium">
                                        {siswa.username}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Kelas</p>
                                    <p className="font-medium">{siswa.kelas}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">ID Siswa</p>
                                    <p className="font-medium">#{siswa.id}</p>
                                </div>
                            </div>
                        </div>

                        {/* Data Buku */}
                        <div className="mb-6 p-4 bg-green-50 rounded-lg">
                            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                                <FaBook className="text-green-600 mr-2" />
                                Data Buku
                            </h3>
                            <div className="flex items-start gap-4">
                                <img
                                    className="w-35 h-48 object-cover rounded-lg"
                                    src={
                                        buku.cover
                                            ? `/storage/${buku.cover}`
                                            : "https://via.placeholder.com/300x450/CCCCCC/FFFFFF?text=No+Cover"
                                    }
                                    alt={buku.judul}
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src =
                                            "https://via.placeholder.com/300x450/CCCCCC/FFFFFF?text=No+Cover";
                                    }}
                                />
                                <div>
                                    <h4 className="font-bold text-lg text-gray-800">
                                        {buku.judul}
                                    </h4>
                                    <p className="text-md text-gray-600">
                                        oleh {buku.penulis}
                                    </p>
                                    <p className="text-sm mt-1">
                                        <span className="text-green-700 font-medium">
                                            {buku.stok}
                                        </span>{" "}
                                        eksemplar tersedia
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Form Input */}
                        <div className="space-y-6">
                            {/* Jumlah Buku */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Jumlah Buku *
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    max={buku.stok}
                                    value={jumlah}
                                    name="jumlah"
                                    onChange={(e) =>
                                        setJumlah(Number(e.target.value))
                                    }
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <p className="mt-1 text-xs text-gray-500">
                                    Maksimal: {buku.stok} eksemplar
                                </p>
                            </div>

                            {/* Tanggal Pengembalian */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tanggal Pengembalian *
                                </label>
                                <input
                                    type="date"
                                    name="tanggal_pengembalian"
                                    value={
                                        tanggalPengembalian ||
                                        getDefaultDueDate()
                                    }
                                    onChange={(e) =>
                                        setTanggalPengembalian(e.target.value)
                                    }
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <p className="mt-1 text-xs text-gray-500">
                                    Default: 1 hari sejak peminjaman
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-end">
                            <button
                                type="button"
                                onClick={() => window.history.back()}
                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center space-x-1"
                            >
                                <FaTimes className="text-sm" />
                                <span>Batal</span>
                            </button>
                            <button
                                type="submit"
                                disabled={jumlah < 1 || jumlah > buku.stok}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center space-x-1 disabled:opacity-75"
                            >
                                <FaSave className="text-sm" />
                                <span>Ajukan Peminjaman</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

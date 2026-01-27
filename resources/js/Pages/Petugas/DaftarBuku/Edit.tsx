// resources/js/Pages/Petugas/DaftarBuku/Edit.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, useForm } from "@inertiajs/react";
import { FormEvent, useRef, useState, useEffect } from "react";
import { FaBook, FaSave, FaTimes, FaImage } from "react-icons/fa";

type Category = {
    id: number;
    nama_kategori: string;
};

type Buku = {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    isbn: string;
    kategori_id: number;
    deskripsi: string | null;
    cover: string | null; // ✅ tambahkan ini
    stok: number; // ✅ tambahkan ini
};

type Props = {
    buku: Buku;
    categories: Category[];
};

export default function EditBuku({ buku, categories }: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [coverPreview, setCoverPreview] = useState<string | null>(null);
    const [newCoverFile, setNewCoverFile] = useState<File | null>(null);

    // Initialize preview from existing cover
    useEffect(() => {
        if (buku.cover) {
            // Asumsikan asset() atau Storage::url() menghasilkan URL lengkap
            // Jika menggunakan Laravel + public disk, biasanya: /storage/covers/...
            setCoverPreview(`/storage/${buku.cover}`);
        }
    }, [buku.cover]);

    const { data, setData, put, processing, errors } = useForm({
        judul: buku.judul,
        cover: buku.cover,
        penulis: buku.penulis,
        penerbit: buku.penerbit,
        tahun_terbit: buku.tahun_terbit ? String(buku.tahun_terbit) : "",
        isbn: buku.isbn,
        kategori_id: buku.kategori_id ? String(buku.kategori_id) : "",
        deskripsi: buku.deskripsi || "",
        stok: buku.stok || 0, // ✅ inisialisasi stok
        _method: "PUT", // opsional, jika backend butuh
    });

    console.log("Data buku", buku);

    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const validTypes = [
                "image/png",
                "image/jpeg",
                "image/jpg",
                "image/svg+xml",
            ];
            if (!validTypes.includes(file.type)) {
                alert(
                    "Format file tidak didukung. Harap unggah PNG, JPG, JPEG, atau SVG."
                );
                if (fileInputRef.current) fileInputRef.current.value = "";
                return;
            }
            setNewCoverFile(file);
            const reader = new FileReader();
            reader.onload = (ev) => {
                setCoverPreview(ev.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleStokChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setData("stok", value === "" ? 0 : Number(value));
    };

    const submit = (e: FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('judul', data.judul);
    formData.append('penulis', data.penulis);
    formData.append('penerbit', data.penerbit);
    formData.append('tahun_terbit', data.tahun_terbit);
    formData.append('isbn', data.isbn);
    formData.append('kategori_id', data.kategori_id);
    formData.append('deskripsi', data.deskripsi);
    formData.append('stok', String(data.stok));

    if (newCoverFile) {
        formData.append('cover', newCoverFile);
    }

    // ✅ Kirim formData sebagai argumen ke-2
    router.put(route("petugas.data-buku.update", buku.id), formData, {
        forceFormData: true,
        onSuccess: () => {
            // opsional: refresh atau notifikasi
        }
    });
};
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Edit Buku
                </h2>
            }
        >
            <Head title="Edit Buku" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaBook className="text-blue-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">
                        Edit Buku
                    </h1>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <form onSubmit={submit}>
                        {/* === Cover Buku === */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Cover Buku
                            </label>
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition cursor-pointer"
                            >
                                {coverPreview ? (
                                    <div className="flex justify-center">
                                        <img
                                            src={coverPreview}
                                            alt="Preview cover"
                                            className="max-h-40 rounded-md shadow-sm"
                                            onError={() =>
                                                setCoverPreview(null)
                                            } // jika error, hapus preview
                                        />
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center space-y-2">
                                        <FaImage className="text-gray-400 text-2xl" />
                                        <p className="text-gray-600 text-sm">
                                            Klik untuk ganti gambar (PNG, JPG,
                                            JPEG, SVG)
                                        </p>
                                    </div>
                                )}
                            </div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".png,.jpg,.jpeg,.svg"
                                onChange={handleCoverChange}
                                className="hidden"
                            />
                            {errors.cover && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.cover}
                                </p>
                            )}
                            <p className="mt-2 text-xs text-gray-500">
                                Biarkan kosong jika tidak ingin mengganti cover
                            </p>
                        </div>

                        {/* === Field Lainnya === */}
                        <div className="grid grid-cols-1 gap-6">
                            {/* Judul */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Judul Buku *
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.judul}
                                    onChange={(e) =>
                                        setData("judul", e.target.value)
                                    }
                                />
                                {errors.judul && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.judul}
                                    </p>
                                )}
                            </div>

                            {/* Penulis */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Penulis *
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.penulis}
                                    onChange={(e) =>
                                        setData("penulis", e.target.value)
                                    }
                                />
                                {errors.penulis && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.penulis}
                                    </p>
                                )}
                            </div>

                            {/* Penerbit */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Penerbit *
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.penerbit}
                                    onChange={(e) =>
                                        setData("penerbit", e.target.value)
                                    }
                                />
                                {errors.penerbit && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.penerbit}
                                    </p>
                                )}
                            </div>

                            {/* Tahun & ISBN */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tahun Terbit *
                                    </label>
                                    <input
                                        type="number"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={data.tahun_terbit}
                                        onChange={(e) =>
                                            setData(
                                                "tahun_terbit",
                                                e.target.value
                                            )
                                        }
                                    />
                                    {errors.tahun_terbit && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.tahun_terbit}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        ISBN
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={data.isbn}
                                        onChange={(e) =>
                                            setData("isbn", e.target.value)
                                        }
                                    />
                                    {errors.isbn && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.isbn}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Kategori */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Kategori *
                                </label>
                                <select
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.kategori_id}
                                    onChange={(e) =>
                                        setData("kategori_id", e.target.value)
                                    }
                                >
                                    <option value="">Pilih Kategori</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.nama_kategori}
                                        </option>
                                    ))}
                                </select>
                                {errors.kategori_id && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.kategori_id}
                                    </p>
                                )}
                            </div>

                            {/* Stok Buku ✅ */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Stok Buku *
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.stok || ""}
                                    onChange={handleStokChange}
                                />
                                {errors.stok && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.stok}
                                    </p>
                                )}
                            </div>

                            {/* Deskripsi */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Deskripsi
                                </label>
                                <textarea
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    rows={4}
                                    value={data.deskripsi}
                                    onChange={(e) =>
                                        setData("deskripsi", e.target.value)
                                    }
                                />
                                {errors.deskripsi && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.deskripsi}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-end">
                            <button
                                type="button"
                                onClick={() => history.back()}
                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center space-x-1"
                            >
                                <FaTimes className="text-sm" />
                                <span>Batal</span>
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center space-x-1 disabled:opacity-75"
                                disabled={processing}
                            >
                                <FaSave className="text-sm" />
                                <span>Perbarui</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

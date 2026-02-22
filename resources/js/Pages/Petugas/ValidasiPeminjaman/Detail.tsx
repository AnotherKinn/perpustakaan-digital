import { formatDate } from '@/utils/getFormatDate';
import { Head, router } from '@inertiajs/react';
import { FormEvent } from 'react';
import {
    FaArrowLeft,
    FaCheckCircle,
    FaTimesCircle
} from 'react-icons/fa';

type dataPeminjaman = {
    id: number;
    nama: string;
    username: string;
    kelas: string;
    jurusan: string;
    judul: string;
    cover: string;
    penulis: string;
    isbn: string;
    kategori: string;
    penerbit: string;
    tahun_terbit: string;
    tanggal_peminjaman: string;
    tanggal_jatuh_tempo: string;
    jumlah: number;
    nomor_telepon: string;
}

type PageProps = {
    peminjaman: dataPeminjaman;
}

export default function DetailValidasi({ peminjaman }: PageProps) {
    console.log(peminjaman)

    const handleValidate = (e: FormEvent) => {
        e.preventDefault();
        router.put(route("petugas.validasi-peminjaman.validate", peminjaman.id));
    };

    const handleReject = (e: FormEvent) => {
        e.preventDefault();
        router.put(route("petugas.validasi-peminjaman.reject", peminjaman.id));
    };

    return (
        <>
            <Head title="Detail Validasi Peminjaman" />

            <div className="min-h-screen bg-gray-50 pt-6 pb-10 px-4">

                <div className="max-w-5xl mx-auto">

                    {/* Back Button */}
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center text-[#002A8C] hover:opacity-70 mb-3 font-medium"
                    >
                        <FaArrowLeft className="mr-2" />
                        Kembali
                    </button>

                    {/* Title */}
                    <h1 className="text-xl font-bold text-gray-800 mb-5">

                        Validasi Data Peminjaman
                    </h1>

                    {/* Container */}
                        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-6">

                        {/* Top Section */}
                        <div className="grid md:grid-cols-2 gap-6">

                            {/* Data Peminjam */}
                            <div className="border rounded-xl p-4">
                                <h2 className="font-bold mb-4 text-[#002A8C]">
                                    Data Peminjam
                                </h2>

                                <div className="space-y-2 text-sm">
                                    <p><span className="font-medium">Nama Lengkap :</span> {peminjaman.nama}</p>
                                    <p><span className="font-medium">Kelas :</span> {peminjaman.kelas}</p>
                                    <p><span className="font-medium">NISN :</span> {peminjaman.username}</p>
                                    <p><span className="font-medium">No. Handphone :</span> {peminjaman.nomor_telepon}</p>
                                </div>
                            </div>

                            {/* Informasi Peminjaman */}
                            <div className="border rounded-xl p-4">
                                <h2 className="font-bold mb-4 text-[#002A8C]">
                                    Informasi Peminjaman
                                </h2>

                                <div className="space-y-2 text-sm">
                                    <p><span className="font-medium">Tanggal Peminjaman :</span> {formatDate(peminjaman.tanggal_peminjaman)}</p>
                                    <p><span className="font-medium">Tanggal Jatuh Tempo :</span> {formatDate(peminjaman.tanggal_jatuh_tempo)}</p>
                                    <p><span className="font-medium">Jumlah Buku :</span> {peminjaman.jumlah} Eksemplar</p>
                                    <p>
                                        <span className="font-medium">Status :</span>
                                        <span className="ml-2 px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700">
                                            Menunggu Validasi
                                        </span>
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Data Buku */}
                        <div className="border rounded-xl p-5">
                            <h2 className="font-bold mb-6 text-[#002A8C]">
                                Data Buku
                            </h2>

                            <div className="flex flex-row gap-8">

                                {/* Cover */}
                                <div className="w-40 hidden md:block">
                                    <img
                                        src={`/storage/${peminjaman.cover}`}
                                        alt={peminjaman.judul}
                                        className="rounded-xl shadow-md border object-cover"
                                    />
                                </div>

                                {/* Detail */}
                                <div className="flex-1 space-y-3 text-sm">
                                    <p><span className="font-medium">Judul Buku :</span> {peminjaman.judul}</p>
                                    <p><span className="font-medium">Penulis :</span> {peminjaman.penulis}</p>
                                    <p><span className="font-medium">Penerbit :</span> {peminjaman.penerbit}</p>
                                    <p><span className="font-medium">ISBN :</span> {peminjaman.isbn}</p>
                                    <p><span className="font-medium">Kategori :</span> {peminjaman.kategori}</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end gap-4 pt-4">

                            <button
                                onClick={handleReject}
                                className="px-6 py-2 rounded-lg border border-[#4C0182] text-[#4C0182] hover:bg-[#4C0182] hover:text-white transition"
                            >
                                Tolak
                            </button>

                            <button
                                onClick={handleValidate}
                                className="px-6 py-2 rounded-lg text-white transition"
                                style={{ background: "linear-gradient(90deg,#002A8C,#4C0182)" }}
                            >
                                Setujui
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

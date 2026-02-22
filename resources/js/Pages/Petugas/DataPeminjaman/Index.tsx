import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { FaBook, FaClock, FaExclamationTriangle, FaSearch } from 'react-icons/fa';

type DataPeminjaman = {
    id: number
    nama: string
    username: string
    kelas: string
    judul: string
    penulis: string
    tanggal_pinjam: string
    tanggal_jatuh_tempo: string
    jumlah: number
    status: 'dipinjam' | 'terlambat'
    hari_terlambat: number
}

type Paginated<T> = {
    data: T[]
    current_page: number
    last_page: number
    per_page: number
    total: number
    links: Array<{ url: string | null; label: string; active: boolean }>
}

type Summary = {
    total_aktif: number
    total_terlambat: number
    jatuh_tempo_hari_ini: number
}

type PageProps = {
    peminjaman: Paginated<DataPeminjaman>
    filters?: {
        search?: string
    }
    summary: Summary
}

export default function IndexDataPeminjaman({
    peminjaman,
    filters,
    summary
}: PageProps) {

    const [search, setSearch] = useState(filters?.search ?? '')

    const formatDate = (date: string) =>
        new Date(date).toLocaleDateString('id-ID')

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()

        router.get(route('petugas.data-peminjaman.index'), {
            search: search
        }, {
            preserveState: true,
            replace: true
        })
    }

    const handleConfirmReturn = (id: number) => {
        router.put(route("petugas.data-peminjaman.konfirmasi", id))
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Data Peminjaman Aktif
                </h2>
            }
        >
            <Head title="Data Peminjaman" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-6 bg-gradient-to-r from-[#002A8C] to-[#4C0182] text-white rounded-xl p-6 shadow-lg flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <FaBook className="text-2xl" />
                        <h1 className="text-md md:text-2xl font-bold">
                            Manajemen Peminjaman Aktif
                        </h1>
                    </div>
                </div>

                {/* 🚀 Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">

                    <div className="bg-gradient-to-r text-center from-[#002A8C] to-[#4C0182] rounded-xl shadow p-4">
                        <p className="text-sm text-white">Total Aktif</p>
                        <p className="text-2xl font-bold text-white">
                            {summary.total_aktif}
                        </p>
                    </div>

                    <div className="bg-gradient-to-r text-center from-[#002A8C] to-[#4C0182] rounded-xl shadow p-4">
                        <p className="text-sm text-white">Terlambat</p>
                        <p className="text-2xl font-bold text-white">
                            {summary.total_terlambat}
                        </p>
                    </div>

                    <div className="bg-gradient-to-r col-span-2 md:col-span-1 text-center from-[#002A8C] to-[#4C0182] rounded-xl shadow p-4">
                        <p className="text-sm text-white">Jatuh Tempo Hari Ini</p>
                        <p className="text-2xl font-bold text-white">
                            {summary.jatuh_tempo_hari_ini}
                        </p>
                    </div>

                </div>

                {/* 🔍 Search */}
                <form onSubmit={handleSearch} className="mb-4">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            placeholder="Cari nama siswa atau judul buku..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:ring-[#002A8C] focus:border-[#002A8C]"
                        />
                        <button
                            type="submit"
                            className="px-4 py-2 bg-[#002A8C] hover:bg-[#4C0182] text-white rounded-lg flex items-center space-x-2"
                        >
                            <FaSearch />
                            <span>Cari</span>
                        </button>
                    </div>
                </form>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">

                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase">No</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Siswa</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Buku</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Jatuh Tempo</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Aksi</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">

                                {peminjaman.data.map((item, index) => {

                                    const globalIndex =
                                        (peminjaman.current_page - 1) *
                                        peminjaman.per_page +
                                        index + 1

                                    return (
                                        <tr key={item.id} className="hover:bg-gray-50 transition">

                                            <td className="px-6 py-4 text-sm">
                                                {globalIndex}
                                            </td>

                                            <td className="px-6 py-4">
                                                <p className="font-semibold">{item.nama}</p>
                                                <p className="text-xs text-gray-500">
                                                    {item.username} • {item.kelas}
                                                </p>
                                            </td>

                                            <td className="px-6 py-4">
                                                <p className="font-semibold">{item.judul}</p>
                                                <p className="text-xs text-gray-500">
                                                    {item.penulis}
                                                </p>
                                            </td>

                                            <td className="px-6 py-4 text-sm">
                                                {formatDate(item.tanggal_jatuh_tempo)}
                                            </td>

                                            <td className="px-6 py-4">
                                                {item.status === 'terlambat' ? (
                                                    <div className="flex items-center space-x-2 text-red-600">
                                                        <FaExclamationTriangle />
                                                        <span className="text-xs font-semibold">
                                                            Terlambat {item.hari_terlambat} hari
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center space-x-2 text-[#002A8C]">
                                                        <FaClock />
                                                        <span className="text-xs font-semibold">
                                                            Dipinjam
                                                        </span>
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() => handleConfirmReturn(item.id)}
                                                    className="px-4 py-1.5 bg-[#002A8C] hover:bg-[#4C0182] text-white text-xs rounded-lg transition"
                                                >
                                                    Konfirmasi
                                                </button>
                                            </td>

                                        </tr>
                                    )
                                })}

                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    )
}

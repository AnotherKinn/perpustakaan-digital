// resources/js/Pages/Petugas/DataSiswa.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { FaEdit, FaTrash, FaSearch, FaPlus, FaEye, FaUsers } from 'react-icons/fa';

export default function DataSiswa() {
    // Dummy data for students
    const students = [
        {
            id: 1,
            name: "Aji Pamungkas",
            nisn: "0861231765",
            class: "11 PPLG 2",
            major: "PPLG",
            phone: "082329453188",
            gender: "Laki-laki",
            points: 100,
        },
        {
            id: 2,
            name: "Mulyono",
            nisn: "0861231766",
            class: "11 PPLG 1",
            major: "PPLG",
            phone: "082329453189",
            gender: "Laki-laki",
            points: 50,
        },
        {
            id: 3,
            name: "Bahili",
            nisn: "0861231767",
            class: "11 PPLG 2",
            major: "PPLG",
            phone: "082329453190",
            gender: "Perempuan",
            points: 50,
        },
        {
            id: 4,
            name: "Rina Sari",
            nisn: "0861231768",
            class: "11 RPL 3",
            major: "RPL",
            phone: "082329453191",
            gender: "Perempuan",
            points: 80,
        },
        {
            id: 5,
            name: "Dedi Prasetyo",
            nisn: "0861231769",
            class: "11 TKJ 1",
            major: "TKJ",
            phone: "082329453192",
            gender: "Laki-laki",
            points: 30,
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Data Siswa
                </h2>
            }
        >
            <Head title="Data Siswa" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 shadow-md flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <FaUsers className="text-indigo-600 text-2xl" />
                        <h1 className="text-2xl font-bold text-gray-800">Data Siswa</h1>
                    </div>

                    {/* Add Button */}
                    <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition flex items-center space-x-1">
                        <FaPlus className="text-sm" />
                        <span>Tambah Siswa</span>
                    </button>
                </div>

                {/* Search Bar */}
                <div className="mb-6 bg-white rounded-xl shadow-lg p-4">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama, NISN, atau kelas..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        No
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Nama
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        NISN
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Kelas
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Jurusan
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        No. HP
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Poin
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {students.map((student, index) => (
                                    <tr key={student.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {index + 1}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-xs font-medium text-gray-700">
                                                    {student.name.charAt(0)}
                                                </div>
                                                <div className="ml-2">
                                                    <div className="text-sm font-medium text-gray-900">{student.name}</div>
                                                    <div className="text-xs text-gray-500">{student.gender}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {student.nisn}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {student.class}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                {student.major}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {student.phone}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                                student.points >= 100 ? 'bg-green-100 text-green-800' :
                                                student.points >= 50 ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-gray-100 text-gray-800'
                                            }`}>
                                                {student.points} Point
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-2">
                                                <button className="text-indigo-600 hover:text-indigo-900">
                                                    <FaEdit />
                                                </button>
                                                <button className="text-red-600 hover:text-red-900">
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination Placeholder */}
                <div className="mt-6 flex justify-center">
                    <nav className="inline-flex rounded-md shadow">
                        <a href="#" className="px-4 py-2 bg-white border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50">
                            Previous
                        </a>
                        <a href="#" className="px-4 py-2 bg-indigo-600 border border-indigo-600 text-sm font-medium text-white">
                            1
                        </a>
                        <a href="#" className="px-4 py-2 bg-white border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50">
                            2
                        </a>
                        <a href="#" className="px-4 py-2 bg-white border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50">
                            3
                        </a>
                        <a href="#" className="px-4 py-2 bg-white border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50">
                            Next
                        </a>
                    </nav>
                </div>

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Kelola data siswa secara berkala untuk memastikan akurasi informasi.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

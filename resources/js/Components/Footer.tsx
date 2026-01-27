// resources/js/Components/Footer.tsx
import { FaInfoCircle, FaQuestionCircle, FaFileContract, FaSchool } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-blue-500 text-white py-8 px-4 sm:px-6 lg:px-8 mt-12">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Identitas Sistem */}
                    <div>
                        <div className="flex items-center space-x-2 mb-3">
                            <FaInfoCircle className="text-blue-400 text-lg" />
                            <h3 className="font-bold text-lg">Identitas Sistem</h3>
                        </div>
                        <p className="text-gray-300 text-sm">
                            Sistem Perpustakaan Digital SMKN 1 Gunung Putri<br />
                            Versi 2.1.0
                        </p>
                    </div>

                    {/* Informasi Institusi */}
                    <div>
                        <div className="flex items-center space-x-2 mb-3">
                            <FaSchool className="text-green-400 text-lg" />
                            <h3 className="font-bold text-lg">Institusi</h3>
                        </div>
                        <p className="text-gray-300 text-sm">
                            SMKN 1 Gunung Putri<br />
                            Jl. Raya Narogong No.123<br />
                            Bogor, Jawa Barat
                        </p>
                    </div>

                    {/* Bantuan & Kejelasan Penggunaan */}
                    <div>
                        <div className="flex items-center space-x-2 mb-3">
                            <FaQuestionCircle className="text-yellow-400 text-lg" />
                            <h3 className="font-bold text-lg">Bantuan</h3>
                        </div>
                        <p className="text-gray-300 text-sm">
                            Butuh bantuan? Hubungi admin perpustakaan<br />
                            atau kunjungi panduan penggunaan di menu "Bantuan".
                        </p>
                    </div>

                    {/* Legalitas */}
                    <div>
                        <div className="flex items-center space-x-2 mb-3">
                            <FaFileContract className="text-purple-400 text-lg" />
                            <h3 className="font-bold text-lg">Legalitas</h3>
                        </div>
                        <p className="text-gray-300 text-sm">
                            &copy; {new Date().getFullYear()} SMKN 1 Gunung Putri.<br />
                            Hak cipta dilindungi undang-undang.
                        </p>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-700 text-center text-gray-400 text-xs">
                    Dikembangkan oleh Tim Pengembang Siswa - Jurusan RPL
                </div>
            </div>
        </footer>
    );
}

// resources/js/Components/Footer.tsx
import { FaMapMarkerAlt, FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="mt-16 border border-gray-200">
            {/* Top Footer */}
            <div className="bg-white px-6 py-12">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                    {/* Left */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">
                            E-Pustaka
                        </h3>
                        <p className="text-gray-600 max-w-md text-sm leading-relaxed">
                            E-Pustaka adalah platform perpustakaan digital yang
                            mendukung budaya literasi dengan menyediakan layanan
                            peminjaman dan pembacaan buku secara online.
                        </p>

                        <div className="flex items-center gap-3 mt-4 text-gray-600 text-sm">
                            <FaMapMarkerAlt />
                            <span>
                                SMKN 1 Gunung Putri, Bogor – Jawa Barat
                            </span>
                        </div>

                        <div className="flex gap-4 mt-5 text-gray-600">
                            <FaInstagram className="hover:text-[#4C0182] cursor-pointer" />
                            <FaFacebookF className="hover:text-[#4C0182] cursor-pointer" />
                            <FaLinkedinIn className="hover:text-[#4C0182] cursor-pointer" />
                        </div>
                    </div>

                    {/* Right */}
                    <div className="bg-indigo-50 rounded-xl p-6">
                        <h4 className="font-semibold text-gray-900 mb-2">
                            Dapatkan Informasi Terbaru
                        </h4>
                        <p className="text-sm text-gray-600 mb-4">
                            Masukkan email Anda untuk mendapatkan informasi
                            terbaru seputar E-Pustaka.
                        </p>

                        <div className="flex gap-3">
                            <input
                                type="email"
                                placeholder="Tulis email Anda"
                                className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <button className="bg-[#002A8C] hover:bg-[#4C0182] transition text-white px-5 rounded-lg text-sm font-semibold">
                                Kirim
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="bg-[#4C0182] text-white text-center text-sm py-4">
                © {new Date().getFullYear()} E-Pustaka. All rights reserved.
            </div>
        </footer>
    );
}

import { FaBookOpen } from "react-icons/fa";

export default function PageLoadingOverlay({ show }: { show: boolean }) {
    if (!show) return null;

    return (
        <div className="fixed inset-0 z-50 bg-white/80 backdrop-blur-sm flex items-center justify-center">
            <div className="flex flex-col items-center gap-4 animate-fade-in">

                {/* Icon + Spinner */}
                <div className="relative flex items-center justify-center">
                    {/* Outer ring */}
                    <div className="w-14 h-14 rounded-full border-4 border-[#002A8C]/20" />

                    {/* Spinning ring */}
                    <div className="absolute w-14 h-14 rounded-full border-4 border-[#4C0182] border-t-transparent animate-spin" />

                    {/* Icon */}
                    <div className="absolute bg-white rounded-full p-3 shadow-sm">
                        <FaBookOpen className="text-[#002A8C] text-lg" />
                    </div>
                </div>

                {/* Text */}
                <div className="text-center">
                    <p className="text-sm font-medium text-[#002A8C]">
                        Memuat konten
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                        Mohon tunggu sebentar...
                    </p>
                </div>
            </div>
        </div>
    );
}

// resources/js/Layouts/GuestLayout.tsx
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-4">
            {/* Container utama — biarkan child yang atur struktur */}
            <div className="w-full max-w-6xl">
                {children}
            </div>
        </div>
    );
}

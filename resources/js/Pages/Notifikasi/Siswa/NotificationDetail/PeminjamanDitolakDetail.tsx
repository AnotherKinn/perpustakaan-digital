type Props = {
    notification: any;
};

export default function PeminjamanDitolakDetail({ notification }: Props) {
    return (
        <div className="space-y-4">

            <p className="text-gray-700 leading-relaxed">
                {notification.pesan}
            </p>

            <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                <p className="text-sm text-red-600 font-medium">
                    Pengajuan untuk buku <strong>{notification.data.judul_buku}</strong> tidak dapat diproses.
                </p>
            </div>

        </div>
    );
}

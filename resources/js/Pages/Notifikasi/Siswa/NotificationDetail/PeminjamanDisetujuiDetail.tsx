type Props = {
    notification: any;
};

export default function PeminjamanDisetujuiDetail({ notification }: Props) {
    return (
        <div className="space-y-4">

            <p className="text-gray-700 leading-relaxed">
                {notification.pesan}
            </p>

            <div className="bg-[#002A8C]/5 border border-[#002A8C]/20 rounded-2xl p-4">
                <p className="text-sm text-[#002A8C] font-medium">
                    Buku <strong>{notification.data.judul_buku}</strong> telah berhasil disetujui.
                </p>
            </div>
        </div>
    );
}

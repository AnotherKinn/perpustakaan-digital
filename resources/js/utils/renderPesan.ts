export const renderPesan = (notif: any) => {
    switch (notif.kode_template) {
        case "PEMINJAMAN_DISETUJUI":
            return `Peminjaman buku ${notif.data.judul_buku} telah disetujui`;

        case "PEMINJAMAN_DITOLAK":
            return `Peminjaman buku ${notif.data.judul_buku} ditolak`;

        case "PENGEMBALIAN_DIKONFIRMASI":
            return `Buku ${notif.data.judul_buku} telah dikembalikan dan dikonfirmasi petugas`;

        default:
            return "Notifikasi baru";
    }
}

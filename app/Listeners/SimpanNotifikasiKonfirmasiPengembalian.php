<?php

namespace App\Listeners;

use App\Constants\NotificationType;
use App\Events\PeminjamanDisetujui;
use App\Events\PengembalianDikonfirmasi;
use App\Models\Notification;

class SimpanNotifikasiKonfirmasiPengembalian
{
    public function handle(PengembalianDikonfirmasi $event): void
    {
        $peminjaman = $event->peminjaman;

        Notification::create([
            'user_id' => $peminjaman->siswa_id,
            'kode_template' => NotificationType::PENGEMBALIAN_DIKONFIRMASI,
            'tipe_notifikasi' => NotificationType::PENGEMBALIAN_DIKONFIRMASI,
            'data' => [
                'peminjaman_id' => $peminjaman->id,
                'judul_buku' => $peminjaman->buku->judul,
            ],
        ]);
    }
}

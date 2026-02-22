<?php

namespace App\Listeners;

use App\Constants\NotificationType;
use App\Events\PeminjamanDisetujui;
use App\Models\Notification;

class SimpanNotifikasiSiswaPeminjamanDisetujui
{
    public function handle(PeminjamanDisetujui $event): void
    {
        $peminjaman = $event->peminjaman;

        Notification::create([
            'user_id' => $peminjaman->siswa_id,
            'kode_template' => NotificationType::PEMINJAMAN_DISETUJUI,
            'tipe_notifikasi' => NotificationType::PEMINJAMAN_DISETUJUI,
            'data' => [
                'peminjaman_id' => $peminjaman->id,
                'judul_buku' => $peminjaman->buku->judul,
            ],
        ]);
    }
}

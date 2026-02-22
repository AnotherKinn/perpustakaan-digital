<?php

namespace App\Listeners;

use App\Constants\NotificationType;
use App\Events\PeminjamanDitolak;
use App\Models\Notification;
use Illuminate\Support\Facades\Log;

class SimpanNotifikasiPeminjamanDitolak
{

    public function handle(PeminjamanDitolak $event): void
    {
        $peminjaman = $event->peminjaman;
        $siswa = $peminjaman->siswa;

        Notification::create([
            'user_id' => $siswa->id, // PRIVATE: hanya siswa terkait
            'kode_template' => 'PEMINJAMAN_DITOLAK',
            'tipe_notifikasi' => 'PEMINJAMAN_DITOLAK',
            'data' => [
                'peminjaman_id' => $peminjaman->id,
                'judul_buku' => $peminjaman->buku->judul,
                'jumlah' => $peminjaman->jumlah,
            ],

        ]);

        Log::info('🔥 EVENT PEMINJAMAN DITOLAK', [
            'id' => $peminjaman->id,
            'judul_buku' => $peminjaman->buku->judul,
            'jumlah' => $peminjaman->jumlah,
            'kode_template' => NotificationType::PEMINJAMAN_DITOLAK
        ]);
    }
}

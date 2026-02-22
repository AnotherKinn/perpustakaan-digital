<?php

namespace App\Listeners;

use App\Events\PeminjamanDiajukan;
use App\Models\Notification;
use App\Models\User;

class SimpanNotifikasiPeminjaman
{
    public function handle(PeminjamanDiajukan $event): void
    {
        $peminjaman = $event->peminjaman;
        $siswa = $peminjaman->siswa;

        $petugas = User::where('role', 'petugas')->get();

        foreach ($petugas as $user) {
            Notification::create([
                'user_id' => $user->id,
                'kode_template' => 'PEMINJAMAN_DIAJUKAN',
                'tipe_notifikasi' => 'PEMINJAMAN_DIAJUKAN',
                'data' => [
                    'peminjaman_id' => $peminjaman->id,
                    'siswa_id' => $siswa->id,
                    'nama_siswa' => $siswa->nama,
                    'judul_buku' => $peminjaman->buku->judul,
                    'jumlah' => $peminjaman->jumlah,
                ],
            ]);
        }
    }
}

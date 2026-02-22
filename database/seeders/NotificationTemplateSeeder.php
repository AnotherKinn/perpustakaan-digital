<?php

namespace Database\Seeders;

use App\Constants\NotificationType;
use App\Models\NotificationTemplate;
use Illuminate\Database\Seeder;

class NotificationTemplateSeeder extends Seeder
{
    public function run(): void
    {
        NotificationTemplate::insert([
            [
                'kode' => NotificationType::PEMINJAMAN_DIAJUKAN,
                'judul_template' => 'Permintaan Peminjaman Baru',
                'pesan_template' => 'Siswa {nama_siswa} mengajukan peminjaman buku {judul_buku}.',
            ],
            [
                'kode' => NotificationType::PEMINJAMAN_DIPROSES,
                'judul_template' => 'Status Peminjaman',
                'pesan_template' => 'Peminjaman buku {judul_buku} telah {status}.',
            ],
            [
                'kode' => NotificationType::PENGEMBALIAN_TERLAMBAT,
                'judul_template' => 'Pengembalian Buku Terlambat',
                'pesan_template' => 'Kamu terlambat mengembalikan buku {judul_buku}.',
            ],
            [
                'kode' => NotificationType::PEMINJAMAN_DISETUJUI,
                'judul_template' => 'Peminjaman Disetujui',
                'pesan_template' => 'Peminjaman buku {judul_buku} telah disetujui.',
            ],
            [
                'kode' => NotificationType::PEMINJAMAN_DITOLAK,
                'judul_template' => 'Peminjaman Ditolak',
                'pesan_template' => 'Mohon maaf, peminjaman buku {judul_buku} telah ditolak.',
            ]
        ]);
    }
}

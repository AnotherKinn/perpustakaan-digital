<?php

// app/Http/Controllers/Siswa/DashboardController.php
namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use App\Models\ProfilSiswa;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        // Data user
        $user = Auth::user();
        $profil = ProfilSiswa::with('kelas')
            ->where('siswa_id', $user->id)
            ->first();

        // Aktivitas peminjaman aktif & selesai
        $activeLoans = Peminjaman::with('buku')
            ->where('siswa_id', $user->id)
            ->whereIn('status', ['dipinjam', 'dikembalikan'])
            ->get()
            ->map(function ($peminjaman) {
                return [
                    'id' => $peminjaman->id,
                    'judul' => $peminjaman->buku->judul ?? '-',
                    'status' => $peminjaman->status === 'dipinjam' ? 'Sedang Dipinjam' : 'Selesai (Pengembalian tepat waktu)',
                    'points' => '+5 Point',
                    'dueDate' => $peminjaman->tanggal_jatuh_tempo,
                    'icon' => $peminjaman->status === 'dipinjam'
                        ? 'FaBook'
                        : 'FaCheckCircle',
                ];
            });

        // Peringkat mingguan (top 3 peminjam minggu ini)
        $weeklyRanking = Peminjaman::selectRaw('siswa_id, COUNT(*) as books, SUM(5) as points')
            ->whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()])
            ->groupBy('siswa_id')
            ->orderByDesc('books')
            ->limit(3)
            ->get()
            ->map(function ($item) {
                $siswa = \App\Models\User::find($item->siswa_id);
                return [
                    'name' => $siswa?->nama ?? 'Anonim',
                    'books' => $item->books,
                    'points' => $item->points,
                ];
            });

        // Aktivitas sanksi (opsional - bisa dikosongkan dulu)
        $otherActivities = [];

        return Inertia::render('Siswa/Dashboard', [
            'user' => [
                'nama' => $user->nama,
                'role' => 'Siswa',
            ],
            'activeLoan' => $activeLoans,
            'weeklyRanking' => $weeklyRanking,
            'otherActivities' => $otherActivities,
        ]);
    }
}

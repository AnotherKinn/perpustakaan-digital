<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use App\Models\ProfilSiswa;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        // =========================
        // PROFIL + TOTAL POINT
        // =========================
        $profil = ProfilSiswa::with('kelas')
            ->where('siswa_id', $user->id)
            ->first();

        $totalPoint = $profil?->point ?? 0;

        // =========================
        // PINJAMAN AKTIF
        // =========================
        $activeLoans = Peminjaman::with('buku')
            ->where('siswa_id', $user->id)
            ->where('status', 'dipinjam')
            ->orderBy('tanggal_jatuh_tempo', 'asc')
            ->get()
            ->map(function ($peminjaman) {

                $isLate = $peminjaman->tanggal_jatuh_tempo < now();

                return [
                    'id' => $peminjaman->id,
                    'judul' => $peminjaman->buku->judul,
                    'status' => $isLate
                        ? 'Terlambat'
                        : 'Sedang Dipinjam',
                    'points' => '+10 Point',
                    'dueDate' => $peminjaman->tanggal_jatuh_tempo,
                ];
            });

        // =========================
        // TOTAL DIPINJAM (UNTUK CARD)
        // =========================
        $totalBorrowed = Peminjaman::where('siswa_id', $user->id)
            ->count();

        // =========================
        // WEEKLY RANKING (OPTIMAL)
        // =========================
        $weeklyRanking = Peminjaman::with('siswa')
            ->selectRaw('siswa_id, COUNT(*) as books')
            ->whereBetween('created_at', [
                now()->startOfWeek(),
                now()->endOfWeek()
            ])
            ->groupBy('siswa_id')
            ->orderByDesc('books')
            ->limit(3)
            ->get()
            ->map(function ($item) {
                return [
                    'name' => $item->siswa?->nama ?? 'Anonim',
                    'books' => $item->books,
                    'points' => $item->books * 5,
                ];
            });

        // =========================
        // STATUS CARD
        // =========================
        $hasLate = $activeLoans->contains(fn($loan) => $loan['status'] === 'Terlambat');

        return Inertia::render('Siswa/Dashboard', [
            'user' => [
                'nama' => $user->nama,
                'role' => 'Siswa',
            ],
            'stats' => [
                'totalBorrowed' => $totalBorrowed,
                'totalPoint' => $totalPoint,
                'hasLate' => $hasLate,
            ],
            'activeLoan' => $activeLoans,
            'weeklyRanking' => $weeklyRanking,
            'otherActivities' => [],
        ]);
    }
}

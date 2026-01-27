<?php

namespace App\Http\Controllers\Petugas;

use App\Http\Controllers\Controller;
use App\Models\Buku;
use App\Models\Peminjaman;
use App\Models\ProfilSiswa;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $totalBuku = Buku::where('status', 'disetujui')->count();

        $bukuSedangDipinjam = Peminjaman::where('status', 'dipinjam')->count();

        $bukuSedangDipinjamTerlambat = Peminjaman::where('status', 'terlambat')->count();

        $bukuTersedia = Buku::where('status', 'disetujui')
            ->where('stok', '>', 0)
            ->count();

        // Ambil top 5 siswa berdasarkan point
        $dataRanking = ProfilSiswa::with([
            'siswa:id,nama',
            'kelas:id,nama_kelas'
        ])
            ->orderByDesc('point')
            ->limit(5)
            ->get()
            ->map(function ($profil) {
                return [
                    'id' => $profil->siswa_id,
                    'nama' => $profil->siswa->nama,
                    'nama_kelas' => $profil->kelas->nama_kelas ?? '-',
                    'point' => $profil->point,
                ];
            });

        return Inertia::render('Petugas/Dashboard', [
            'totalBuku' => $totalBuku,
            'bukuSedangDipinjam' => $bukuSedangDipinjam,
            'bukuSedangDipinjamTerlambat' => $bukuSedangDipinjamTerlambat,
            'bukuTersedia' => $bukuTersedia,
            'dataRanking' => $dataRanking,
        ]);
    }
}

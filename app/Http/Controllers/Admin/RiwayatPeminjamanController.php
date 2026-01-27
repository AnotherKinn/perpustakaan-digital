<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RiwayatPeminjamanController extends Controller
{
    public function index() {
        $riwayatPeminjaman = Peminjaman::with([
    'siswa.profil.kelas',
    'siswa.profil.walikelas',
    'buku',
    ])
        ->orderBy('created_at', 'desc')
        ->paginate(10)
        ->through(function ($peminjaman) {
            return [
                'id' => $peminjaman->id,
                'nama' => $peminjaman->siswa->nama,
                'nisn' => $peminjaman->siswa->username,
                'kelas' => $peminjaman->siswa->profil->kelas->nama_kelas ?? '-',
                'judul' => $peminjaman->buku->judul,
                'penulis' => $peminjaman->buku->penulis,
                'tanggal_pinjam' => $peminjaman->tanggal_pinjam ?? "-",
                'tanggal_jatuh_tempo' => $peminjaman->tanggal_jatuh_tempo ?? "-",
                'tanggal_kembali' => $peminjaman->tanggal_kembali ?? "-",
                'status' => $peminjaman->status,
                'jumlah' => $peminjaman->jumlah
            ];
        });
        return Inertia::render('Admin/RiwayatPeminjaman/Index', [
            'riwayatPeminjaman' => $riwayatPeminjaman
        ]);
    }
}

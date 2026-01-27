<?php

namespace App\Http\Controllers\Petugas;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DataPeminjamanController extends Controller
{
    public function index() {
        $dataPeminjaman = Peminjaman::with(['siswa.profil.kelas', 'buku'])
        ->where('status', 'dipinjam')
        ->paginate(10)
        ->through(function ($peminjaman) {
            return [
                'id' => $peminjaman->id,
                'nama' => $peminjaman->siswa->nama,
                'username' => $peminjaman->siswa->username,
                'kelas' => $peminjaman->siswa->profil->kelas->nama_kelas ?? '-',
                'judul' => $peminjaman->buku->judul,
                'penulis' => $peminjaman->buku->penulis,
                'tanggal_pinjam' => $peminjaman->tanggal_pinjam,
                'tanggal_jatuh_tempo' => $peminjaman->tanggal_jatuh_tempo,
                'tanggal_kembali' => $peminjaman->tanggal_kembali,
                'jumlah' => $peminjaman->jumlah,
                'status' => $peminjaman->status,
                // 'rating' => $peminjaman->buku->rating
            ];
        });

        return Inertia::render('Petugas/DataPeminjaman/Index', [
            'peminjaman' => $dataPeminjaman
        ]);
    }

    public function confirmation(Peminjaman $peminjaman) {
        $peminjaman->update([
            'status' => 'dikembalikan',
            'tanggal_kembali' => Carbon::today(),
        ]);

        $buku = $peminjaman->buku;
        $buku->increment('stok', $peminjaman->jumlah);

        return back()->with('success', 'Peminjaman berhasil dikembalikan!');
    }
}

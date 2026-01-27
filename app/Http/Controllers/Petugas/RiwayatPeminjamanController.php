<?php

namespace App\Http\Controllers\Petugas;

use App\Exports\DataPeminjamanExport;
use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class RiwayatPeminjamanController extends Controller
{
    public function index() {
        $dataPeminjaman = Peminjaman::with(['siswa.profil.kelas', 'siswa.profil.jurusan', 'buku.kategori'])
        ->paginate(10)
        ->through(function ($peminjaman) {
            return [
                'id' => $peminjaman->id,
                'nama' => $peminjaman->siswa->nama,
                'username' => $peminjaman->siswa->username,
                'kelas' => $peminjaman->siswa->profil->kelas->nama_kelas ?? '-',
                'jurusan' => $peminjaman->siswa->profil->jurusan->nama_jurusan ?? '-',
                'judul' => $peminjaman->buku->judul,
                'cover' => $peminjaman->buku->cover,
                'penerbit' => $peminjaman->buku->penerbit,
                'tahun_terbit' => $peminjaman->buku->tahun_terbit,
                'isbn' => $peminjaman->buku->isbn,
                'kategori' => $peminjaman->buku->kategori->nama_kategori,
                'penulis' => $peminjaman->buku->penulis,
                'tanggal_peminjaman' => $peminjaman->tanggal_pinjam,
                'tanggal_jatuh_tempo' => $peminjaman->tanggal_jatuh_tempo,
                'tanggal_kembali' => $peminjaman->tanggal_kembali,
                'jumlah' => $peminjaman->jumlah,
                'status' => $peminjaman->status
            ];
        });
        return Inertia::render('Petugas/Riwayat/Index', [
            'peminjaman' => $dataPeminjaman
        ]);
    }


    public function export() {
        return Excel::download(
            new DataPeminjamanExport,
            'data-peminjaman.xlsx'
        );
    }
}

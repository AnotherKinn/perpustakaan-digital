<?php

namespace App\Http\Controllers\Petugas;

use App\Events\PeminjamanDisetujui;
use App\Events\PeminjamanDitolak;
use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ValidasiPeminjamanController extends Controller
{
    public function index() {
        $dataPeminjaman = Peminjaman::with(['siswa.profil.kelas','siswa.profil.jurusan', 'buku'])
        ->where('status', 'menunggu_validasi')
        ->paginate(10)
        ->through(function ($peminjaman) {
            return [
                'id' => $peminjaman->id,
                'nama' => $peminjaman->siswa->nama,
                'kelas' => $peminjaman->siswa->profil->kelas->nama_kelas ?? '-',
                'cover' => $peminjaman->buku->cover,
                'jurusan' => $peminjaman->siswa->profil->jurusan->nama_jurusan ?? '-',
                'judul' => $peminjaman->buku->judul,
                'penulis' => $peminjaman->buku->penulis,
                'tanggal_peminjaman' => $peminjaman->tanggal_pinjam,
                'jumlah' => $peminjaman->jumlah
            ];
        });
        return Inertia::render('Petugas/ValidasiPeminjaman/Index', [
            'peminjaman' => $dataPeminjaman
        ]);
    }

    public function show(Peminjaman $peminjaman) {
        $peminjaman = Peminjaman::with(['siswa.profil.kelas','siswa.profil.jurusan', 'buku.kategori'])
        ->where('id', $peminjaman->id)
        ->first();

        $peminjaman = [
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
            'jumlah' => $peminjaman->jumlah,
            'nomor_telepon' => $peminjaman->siswa->profil->nomor_telepon,
        ];

        return Inertia::render('Petugas/ValidasiPeminjaman/Detail', [
            'peminjaman' => $peminjaman
        ]);
    }

    public function validate(Peminjaman $peminjaman) {
        $peminjaman->update([
            'status' => 'dipinjam'
        ]);

        $peminjaman->load('buku');

        event (new PeminjamanDisetujui($peminjaman));
        return to_route('petugas.validasi-peminjaman')->with('success', 'Peminjaman berhasil disetujui!');
    }

    public function reject(Peminjaman $peminjaman) {
        $peminjaman->update([
            'status' => 'ditolak'
        ]);

        $peminjaman->load('buku');

        event (new PeminjamanDitolak($peminjaman));
        return to_route('petugas.validasi-peminjaman')->with('success', 'Peminjaman berhasil ditolak!');
    }
}

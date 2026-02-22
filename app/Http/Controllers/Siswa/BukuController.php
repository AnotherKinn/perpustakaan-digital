<?php

namespace App\Http\Controllers\Siswa;

use App\Events\PeminjamanDiajukan;
use App\Http\Controllers\Controller;
use App\Models\Buku;
use App\Models\Peminjaman;
use App\Models\ProfilSiswa;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BukuController extends Controller
{
    public function index()
    {
        $books = Buku::with('kategori')
            ->where('status', 'disetujui')
            ->get();

        return Inertia::render('Siswa/Buku/Index', [
            'books' => $books
        ]);
    }

    public function show($id)
    {
        $books = Buku::with('kategori')->findOrFail($id);

        return Inertia::render('Siswa/Buku/DetailBuku', [
            'book' => $books
        ]);
    }

    public function create(Buku $buku)
    {
        $siswa = Auth::user();
        $siswa = ProfilSiswa::where('siswa_id', $siswa->id)
            ->with(['siswa', 'kelas'])
            ->first();
        return Inertia::render('Siswa/Buku/Create', [
            'siswa' => [
                'id' => $siswa->siswa->id,
                'nama' => $siswa->siswa->nama,
                'username' => $siswa->siswa->username,
                'kelas' => $siswa->kelas->nama_kelas,
            ],
            'buku' => [
                'id' => $buku->id,
                'judul' => $buku->judul,
                'penulis' => $buku->penulis,
                'cover' => $buku->cover,
                'stok' => $buku->stok,
            ],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'buku_id' => 'required|exists:buku,id',
            'jumlah' => 'required|integer|min:1',
            'tanggal_pengembalian' => 'required|date',
        ]);

        // Cek stok tersedia
        $buku = Buku::findOrFail($validated['buku_id']);
        if ($validated['jumlah'] > $buku->stok) {
            return back()->withErrors(['jumlah' => 'Stok tidak mencukupi']);
        }

        $peminjaman = Peminjaman::create([
            'siswa_id' => Auth::id(),
            'buku_id' => $validated['buku_id'],
            'jumlah' => $validated['jumlah'],
            'tanggal_pinjam' => today(),
            'tanggal_jatuh_tempo' => $validated['tanggal_pengembalian'],
            'status' => 'menunggu_validasi',
        ]);

        event(new PeminjamanDiajukan($peminjaman));


        // Mendapatkan point
        $pointsToAdd = 10;
        $siswa = ProfilSiswa::where('siswa_id', Auth::id())->first();
        $siswa->increment('point', $pointsToAdd);

        // Kurangi stok
        $buku->decrement('stok', $validated['jumlah']);

        return to_route('siswa.riwayat-peminjaman')->with('success', 'Peminjaman berhasil diajukan!');
    }

    public function validate(Peminjaman $peminjaman)
    {
        $peminjaman->update([
            'status' => 'dipinjam'
        ]);
        return to_route('siswa.buku-saya')->with('success', 'Peminjaman berhasil disetujui!');
    }

    public function reject(Peminjaman $peminjaman)
    {
        $peminjaman->update([
            'status' => 'ditolak'
        ]);
        return to_route('siswa.buku-saya')->with('success', 'Peminjaman berhasil ditolak!');
    }
}

<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use App\Models\Ulasan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;

class RiwayatPeminjamanController extends Controller
{
    /**
     * Menampilkan riwayat peminjaman buku milik siswa
     * yang berisi dengan parameter id siswa
     *
     * @return \Illuminate\Http\Response
     */
    // app/Http/Controllers/Siswa/RiwayatPeminjamanController.php
    public function index()
    {
        $books = Peminjaman::with(['buku', 'ulasan', 'siswa.profil'])
            ->where('siswa_id', Auth::id())
            ->get()
            ->map(function ($peminjaman) {
                return [
                    'id' => $peminjaman->id,
                    'peminjaman_id' => $peminjaman->id,
                    'judul' => $peminjaman->buku->judul,
                    'penulis' => $peminjaman->buku->penulis,
                    'cover' => $peminjaman->buku->cover,
                    'tanggal_pinjam' => $peminjaman->tanggal_pinjam,
                    'tanggal_jatuh_tempo' => $peminjaman->tanggal_jatuh_tempo,
                    'tanggal_kembali' => $peminjaman->tanggal_kembali,
                    'jumlah' => $peminjaman->jumlah,
                    'status' => $peminjaman->status,
                    'rating' => $peminjaman->ulasan->rating ?? 0,
                    // Data peminjam
                    'nama' => $peminjaman->siswa->nama,
                    'username' => $peminjaman->siswa->username,
                    'kelas' => $peminjaman->siswa->profil?->kelas?->nama_kelas ?? '-',
                ];
            });

        return Inertia::render('Siswa/Riwayat/Index', [
            'books' => $books
        ]);
    }

    public function storeUlasan(Request $request)
    {
        $validated = $request->validate([
            'buku_id' => 'required|exists:buku,id',
            'rating' => 'required|integer|min:1|max:5',
            'ulasan' => 'nullable|string|max:500'
            ]);

        // Simpan ulasan
        Ulasan::updateOrCreate(
            [
                'siswa_id' => Auth::id(),
                'buku_id' => $validated['buku_id'],
            ],
            [
                'rating' => $validated['rating'],
                'ulasan' => $validated['ulasan'] ?? '',
            ]
        );
    }

    // app/Http/Controllers/Siswa/RiwayatPeminjamanController.php


    public function downloadBukti(Peminjaman $peminjaman)
    {
        // Pastikan hanya pemilik yang bisa download
        if ($peminjaman->siswa_id !== Auth::id()) {
            abort(403);
        }

        $data = [
            'peminjaman' => $peminjaman->load(['buku', 'siswa.profil.kelas']),
        ];

        $pdf = Pdf::loadView('pdf.bukti-peminjaman', $data);
        return $pdf->download('bukti-peminjaman-' . $peminjaman->id . '.pdf');
    }
}

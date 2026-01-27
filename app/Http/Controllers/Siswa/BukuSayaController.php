<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BukuSayaController extends Controller
{
    public function index()
    {
        $books = Peminjaman::with('buku')
            ->where('siswa_id', Auth::id())
            ->where('status', 'dipinjam')
            ->get()
            ->map(function ($peminjaman) {
                return [
                    'id' => $peminjaman->id,
                    'judul' => $peminjaman->buku->judul ?? '-',
                    'penulis' => $peminjaman->buku->penulis ?? '-',
                    'tanggal_pinjam' => $peminjaman->tanggal_pinjam,
                    'tanggal_jatuh_tempo' => $peminjaman->tanggal_jatuh_tempo,
                    'status' => $peminjaman->status,
                    'jumlah' => $peminjaman->jumlah,
                ];
            });


        return Inertia::render('Siswa/BukuSaya/Index', [
            'books' => $books,
        ]);
    }

    public function perpanjang(Request $request)
    {
        $validated = $request->validate([
            'peminjaman_id' => 'required|exists:peminjaman,id,siswa_id,' . Auth::id(),
            'tanggal_jatuh_tempo' => 'required|date|after:today',
        ]);

        $peminjaman = Peminjaman::where('id', $validated['peminjaman_id'])
            ->where('siswa_id', Auth::id())
            ->firstOrFail();

        $peminjaman->update([
            'tanggal_jatuh_tempo' => $validated['tanggal_jatuh_tempo'],
            'status' => 'menunggu_validasi',
        ]);

        return back()->with('success', 'Tanggal pengembalian berhasil diperbarui!');
    }
}

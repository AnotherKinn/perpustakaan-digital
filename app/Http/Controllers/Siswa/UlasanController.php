<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use App\Models\Ulasan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UlasanController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'peminjaman_id' => 'required|exists:peminjaman,id',
            'rating'        => 'required|integer|min:1|max:5',
            'ulasan'        => 'nullable|string|max:1000',
        ]);

        $peminjaman = Peminjaman::where('id', $request->peminjaman_id)
            ->where('siswa_id', Auth::id())
            ->whereNotNull('tanggal_kembali')
            ->firstOrFail();

        // Cegah double review untuk peminjaman yang sama
        if ($peminjaman->ulasan()->exists()) {
            return back()->withErrors([
                'ulasan' => 'Peminjaman ini sudah memiliki ulasan.',
            ]);
        }

        Ulasan::create([
            'peminjaman_id' => $peminjaman->id,
            'siswa_id'      => Auth::id(),
            'rating'        => $request->rating,
            'ulasan'        => $request->ulasan,
        ]);

        return redirect()->route('siswa.riwayat-peminjaman');
    }
}

<?php

namespace App\Http\Controllers\Petugas;

use App\Events\PengembalianDikonfirmasi;
use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DataPeminjamanController extends Controller
{

public function index(Request $request)
{
    $today = Carbon::today();
    $search = $request->query('search');

    $query = Peminjaman::with(['siswa.profil.kelas', 'buku'])
        ->where('status', 'dipinjam');

    // 🔍 Real Search
    if ($search) {
        $query->where(function ($q) use ($search) {
            $q->whereHas('siswa', function ($q2) use ($search) {
                $q2->where('nama', 'like', "%{$search}%")
                   ->orWhere('username', 'like', "%{$search}%");
            })
            ->orWhereHas('buku', function ($q3) use ($search) {
                $q3->where('judul', 'like', "%{$search}%");
            });
        });
    }

    $data = $query
        ->orderBy('tanggal_jatuh_tempo')
        ->paginate(10)
        ->withQueryString()
        ->through(function ($peminjaman) use ($today) {

            $isTerlambat =
                is_null($peminjaman->tanggal_kembali) &&
                $today->greaterThan($peminjaman->tanggal_jatuh_tempo);

            $hariTerlambat = $isTerlambat
                ? $peminjaman->tanggal_jatuh_tempo->diffInDays($today)
                : 0;

            return [
                'id' => $peminjaman->id,
                'nama' => $peminjaman->siswa->nama,
                'username' => $peminjaman->siswa->username,
                'kelas' => $peminjaman->siswa->profil->kelas->nama_kelas ?? '-',
                'judul' => $peminjaman->buku->judul,
                'penulis' => $peminjaman->buku->penulis,
                'tanggal_pinjam' => $peminjaman->tanggal_pinjam,
                'tanggal_jatuh_tempo' => $peminjaman->tanggal_jatuh_tempo,
                'jumlah' => $peminjaman->jumlah,
                'status' => $isTerlambat ? 'terlambat' : 'dipinjam',
                'hari_terlambat' => $hariTerlambat,
            ];
        });

    // 🚀 Summary Analytics
    $totalAktif = Peminjaman::where('status', 'dipinjam')->count();

    $totalTerlambat = Peminjaman::where('status', 'dipinjam')
        ->whereDate('tanggal_jatuh_tempo', '<', $today)
        ->count();

    $jatuhTempoHariIni = Peminjaman::where('status', 'dipinjam')
        ->whereDate('tanggal_jatuh_tempo', $today)
        ->count();

    return Inertia::render('Petugas/DataPeminjaman/Index', [
        'peminjaman' => $data,
        'filters' => [
            'search' => $search
        ],
        'summary' => [
            'total_aktif' => $totalAktif,
            'total_terlambat' => $totalTerlambat,
            'jatuh_tempo_hari_ini' => $jatuhTempoHariIni,
        ]
    ]);
}

    public function confirmation(Peminjaman $peminjaman) {
        if ($peminjaman->status !== 'dipinjam') {
    return back()->with('error', 'Status tidak valid.');
}


        $peminjaman->update([
            'status' => 'dikembalikan',
            'tanggal_kembali' => Carbon::today(),
        ]);

        $buku = $peminjaman->buku;
        $buku->increment('stok', $peminjaman->jumlah);

        $peminjaman->load('buku');

        event (new PengembalianDikonfirmasi($peminjaman));

        return back()->with('success', 'Peminjaman berhasil dikembalikan!');
    }
}

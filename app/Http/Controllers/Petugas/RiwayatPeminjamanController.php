<?php

namespace App\Http\Controllers\Petugas;

use App\Exports\DataPeminjamanExport;
use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class RiwayatPeminjamanController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->query('status', 'semua');
        $search = $request->query('search', '');

        $query = Peminjaman::with(['siswa.profil.kelas', 'siswa.profil.jurusan', 'buku.kategori']);

        if ($status !== 'semua') {
            $query->where('status', $status);
        }

        if (!empty($search)) {
            $query->where(function ($q) use ($search) {
                $q->whereHas('siswa', function ($sq) use ($search) {
                    $sq->where('nama', 'LIKE', "%{$search}%")
                        ->orWhere('username', 'LIKE', "%{$search}%");
                        // ->orWhere('username', 'LIKE', "%{$search}%");
                })
                    ->orWhereHas('buku', function ($bq) use ($search) {
                        $bq->where('judul', 'LIKE', "%{$search}%")
                            ->orWhere('penulis', 'LIKE', "%{$search}%")
                            ->orWhere('isbn', 'LIKE', "%{$search}%");
                    });
            });
        }

        // 🔍 Debug: Lihat SQL query yang dihasilkan
        Log::info('Search Query:', [
            'search' => $search,
            'sql' => $query->toSql(),
            'bindings' => $query->getBindings()
        ]);

        $dataPeminjaman = $query->latest('tanggal_pinjam')
            ->paginate(10)
            ->withQueryString()
            ->through(function ($peminjaman) {
                return [
                    'id' => $peminjaman->id,
                    'nama' => $peminjaman->siswa->nama,
                    'username' => $peminjaman->siswa->username ?? $peminjaman->siswa->username,
                    'kelas' => $peminjaman->siswa->profil->kelas->nama_kelas ?? '-',
                    'judul' => $peminjaman->buku->judul,
                    'penulis' => $peminjaman->buku->penulis,
                    'tanggal_pinjam' => $peminjaman->tanggal_pinjam,
                    'tanggal_jatuh_tempo' => $peminjaman->tanggal_jatuh_tempo,
                    'tanggal_kembali' => $peminjaman->tanggal_kembali,
                    'jumlah' => $peminjaman->jumlah,
                    'status' => $peminjaman->status
                ];
            });

        // 🔍 Debug: Lihat hasil
        Log::info('Result count:', ['total' => $dataPeminjaman->total()]);

        return Inertia::render('Petugas/Riwayat/Index', [
            'riwayatPeminjaman' => $dataPeminjaman,
            'filterStatus' => $status,
            'searchQuery' => $search,
        ]);
    }

    public function export()
    {
        return Excel::download(
            new DataPeminjamanExport,
            'data-peminjaman.xlsx'
        );
    }
}

<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Buku;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VerifikasiBukuController extends Controller
{
    public function index()
    {
        $dataBuku = Buku::with(['kategori', 'creator'])
            ->where('status', 'diajukan')
            ->paginate(10)
            ->through(function ($buku) {
                return [
                    'id' => $buku->id,
                    'judul' => $buku->judul,
                    'cover' => $buku->cover,
                    'penulis' => $buku->penulis,
                    'penerbit' => $buku->penerbit,
                    'tahun_terbit' => $buku->tahun_terbit,
                    'isbn' => $buku->isbn,
                    'kategori' => $buku->kategori->nama_kategori,
                    'deskripsi' => $buku->deskripsi,
                    'stok' => $buku->stok,
                    'created_at' => $buku->created_at,
                    'created_by' => $buku->creator->nama ?? "-",
                ];
            });
        return Inertia::render('Admin/VerifikasiDataBuku/Index', [
            'dataBuku' => $dataBuku
        ]);
    }

    public function show(Buku $buku)
    {
        $buku->load(['kategori', 'creator']);

        return Inertia::render('Admin/VerifikasiDataBuku/Detail', [
            'buku' => [
                'id' => $buku->id,
                'judul' => $buku->judul,
                'cover' => $buku->cover,
                'penulis' => $buku->penulis,
                'penerbit' => $buku->penerbit,
                'tahun_terbit' => $buku->tahun_terbit,
                'isbn' => $buku->isbn,
                'kategori' => $buku->kategori?->nama_kategori,
                'deskripsi' => $buku->deskripsi,
                'stok' => $buku->stok,
                'created_at' => $buku->created_at,
                'created_by' => $buku->creator->nama ?? '-',
            ]
        ]);
    }

    public function verify(Buku $buku)
    {
        $buku->status = 'disetujui';
        $buku->save();
        return redirect()->route('admin.verifikasi-buku');
    }

    public function reject(Buku $buku)
    {
        $buku->status = 'ditolak';
        $buku->save();
        return redirect()->route('admin.verifikasi-buku');
    }
}

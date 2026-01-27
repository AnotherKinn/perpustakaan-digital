<?php

namespace App\Http\Controllers\Petugas;

use App\Http\Controllers\Controller;
use App\Models\Buku;
use App\Models\Kategori;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class BukuController extends Controller
{
    public function index(): Response
    {
        $books = Buku::with('kategori')
        ->paginate(10);
        return Inertia::render('Petugas/DaftarBuku/Index', [
            'books' => $books,
        ]);
    }

    public function create(): Response
    {
        $categories = Kategori::select(['id', 'nama_kategori'])->get();
        return Inertia::render('Petugas/DaftarBuku/Create', [
            'categories' => $categories,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'cover' => 'nullable|image|mimes:jpeg,png,jpg,svg|max:2048',
            'penulis' => 'required|string|max:255',
            'penerbit' => 'required|string|max:255',
            'tahun_terbit' => 'required|integer|min:1900|max:' . date('Y'),
            'isbn' => 'required|string|max:20|unique:buku,isbn',
            'kategori_id' => 'required|exists:kategori,id',
            'deskripsi' => 'nullable|string',
            'stok' => 'required|integer|min:0',
            ]);

            if ($request->hasFile('cover')) {
                $validated['cover'] = $request
                ->file('cover')
                ->store('covers', 'public');
                }

        // Contoh simulasi pengajuan buku

        Buku::create([
            'judul' => $validated['judul'],
            'penulis' => $validated['penulis'],
            'penerbit' => $validated['penerbit'],
            'tahun_terbit' => $validated['tahun_terbit'],
            'isbn' => $validated['isbn'],
            'kategori_id' => $validated['kategori_id'],
            'deskripsi' => $validated['deskripsi'],
            'cover' => $validated['cover'],
            'stok' => $validated['stok'],
            'status' => 'diajukan',
            'created_by' => Auth::id(),
        ]);

        return to_route('petugas.data-buku')
            ->with('success', 'Buku berhasil ditambahkan.');
    }


    public function edit(Buku $buku): Response
    {
        $categories = Kategori::all(['id', 'nama_kategori']);
        return Inertia::render('Petugas/DaftarBuku/Edit', [
            'buku' => [
                'id' => $buku->id,
                'judul' => $buku->judul,
                'penulis' => $buku->penulis,
                'penerbit' => $buku->penerbit,
                'tahun_terbit' => $buku->tahun_terbit,
                'isbn' => $buku->isbn,
                'kategori_id' => $buku->kategori_id,
                'deskripsi' => $buku->deskripsi,
                'cover' => $buku->cover,
                'stok' => $buku->stok
            ],
            'categories' => $categories,
        ]);
    }


    public function update(Request $rootRequest, Buku $buku)
{
    $validated = $rootRequest->validate([
        'judul' => 'required|string|max:255',
        'cover' => 'nullable|image|mimes:jpeg,png,jpg,svg|max:2048', // ini untuk file input
        'penulis' => 'required|string|max:255',
        'penerbit' => 'required|string|max:255',
        'tahun_terbit' => 'required|integer|min:1900|max:' . date('Y'),
        'isbn' => 'required|string|max:20|unique:buku,isbn,' . $buku->id,
        'kategori_id' => 'required|exists:kategori,id',
        'deskripsi' => 'nullable|string',
        'stok' => 'required|integer|min:0',
    ]);

    // Siapkan data untuk update
    $updateData = [
        'judul' => $validated['judul'],
        'penulis' => $validated['penulis'],
        'penerbit' => $validated['penerbit'],
        'tahun_terbit' => $validated['tahun_terbit'],
        'isbn' => $validated['isbn'],
        'kategori_id' => $validated['kategori_id'],
        'deskripsi' => $validated['deskripsi'],
        'stok' => $validated['stok'],
    ];

    // Handle cover
    if ($rootRequest->hasFile('cover')) {
        // Hapus cover lama jika ada (opsional tapi disarankan)
        if ($buku->cover) {
            Storage::disk('public')->delete($buku->cover);
        }

        // Simpan cover baru ke kolom **cover_path**
        $updateData['cover'] = $rootRequest->file('cover')->store('covers', 'public');
    }

    $buku->update($updateData);

    return to_route('petugas.data-buku')->with('success', 'Buku berhasil diperbarui.');
}

    public function destroy(Buku $buku)
    {
        $buku->delete();
        return to_route('petugas.data-buku')->with('success', 'Buku berhasil dihapus.');
    }
}

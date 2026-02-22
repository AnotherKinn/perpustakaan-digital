<?php

namespace App\Http\Controllers\Petugas;

use App\Http\Controllers\Controller;
use App\Models\Kategori;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class KategoriController extends Controller
{
    public function index(): Response
    {
        $categories = Kategori::withCount('buku')
            ->orderBy('nama_kategori')
            ->paginate(10);

        return Inertia::render('Petugas/DataKategori/Index', [
            'categories' => $categories,
        ]);
    }



    public function create(): Response
    {
        return Inertia::render('Petugas/DataKategori/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama_kategori' => 'required|string|max:255|unique:kategori,nama_kategori',
        ]);

        Kategori::create($request->only('nama_kategori'));

        return to_route('petugas.data-kategori')->with('success', 'Kategori berhasil ditambahkan.');
    }

    public function edit(Kategori $kategori): Response
    {
        return Inertia::render('Petugas/DataKategori/Edit', [
            'kategori' => $kategori,
        ]);
    }

    public function update(Request $request, Kategori $kategori)
    {
        $request->validate([
            'nama_kategori' => 'required|string|max:255|unique:kategori,nama_kategori,' . $kategori->id,
        ]);

        $kategori->update($request->only('nama_kategori'));

        return to_route('petugas.data-kategori')->with('success', 'Kategori berhasil diperbarui.');
    }

    public function destroy(Kategori $kategori)
    {
        if ($kategori->buku()->count() > 0) {
            return to_route('petugas.data-kategori')
                ->with('error', 'Kategori tidak dapat dihapus karena masih memiliki buku.');
        }

        $kategori->delete();

        return to_route('petugas.data-kategori')
            ->with('success', 'Kategori berhasil dihapus.');
    }
}

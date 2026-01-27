<?php

namespace App\Http\Controllers\Petugas;

use App\Http\Controllers\Controller;
use App\Models\Jurusan;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JurusanController extends Controller
{
    public function index() {
        $jurusan = Jurusan::select('id', 'nama_jurusan')->paginate(5);

        return Inertia::render('Petugas/DataJurusan/Index', [
            'jurusan' => $jurusan
        ]);
    }

    public function create() {
        return Inertia::render('Petugas/DataJurusan/Create');
    }

    public function edit(Jurusan $jurusan) {
        return Inertia::render('Petugas/DataJurusan/Edit', [
            'jurusan' => $jurusan
        ]);
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'nama_jurusan' => 'required|string|max:255',
        ]);

        Jurusan::create($validated);

        return to_route('petugas.data-jurusan')->with('success', 'Jurusan berhasil ditambahkan.');
    }

    public function update(Request $request, Jurusan $jurusan) {
        $validated = $request->validate([
            'nama_jurusan' => 'required|string|max:255',
        ]);

        $jurusan->update($validated);

        return to_route('petugas.data-jurusan')->with('success', 'Jurusan berhasil diperbarui.');
    }

    public function destroy(Jurusan $jurusan) {
        $jurusan->delete();

        return to_route('petugas.data-jurusan')->with('success', 'Jurusan berhasil dihapus.');
    }
}

<?php

namespace App\Http\Controllers\Petugas;

use App\Http\Controllers\Controller;
use App\Models\Kelas;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KelasController extends Controller
{
    public function index() {
        $kelas = Kelas::orderBy('created_at', 'desc')
        ->with('walikelas')
        ->paginate(10);

        return Inertia::render('Petugas/DataKelas/Index', [
            'kelas' => $kelas
        ]);
    }

    public function create() {
        return Inertia::render('Petugas/DataKelas/Create');
    }

    public function edit(Kelas $kelas) {
        return Inertia::render('Petugas/DataKelas/Edit', [
            'kelas' => $kelas
        ]);
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'nama_kelas' => 'required|string|max:255',
        ]);

        Kelas::create($validated);

        return to_route('petugas.data-kelas')->with('success', 'Kelas berhasil ditambahkan.');
    }

    public function update(Kelas $kelas, Request $request) {
        $validated = $request->validate([
            'nama_kelas' => 'required|string|max:255',
        ]);

        $kelas->update($validated);

        return to_route('petugas.data-kelas')->with('success', 'Kelas berhasil diperbarui.');
    }

    public function destroy(Kelas $kelas) {
        $kelas->delete();

        return to_route('petugas.data-kelas')->with('success', 'Kelas berhasil dihapus.');
    }
}

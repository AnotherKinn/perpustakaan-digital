<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Kelas;
use App\Models\Walikelas;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WalikelasController extends Controller
{
    public function index()
    {
        $walikelas = Walikelas::with('kelas')
            ->paginate(10);

        return Inertia::render('Admin/DataWalikelas/Index', [
            'walikelas' => $walikelas
        ]);
    }

    public function create()
    {
        $kelas = Kelas::select('id', 'nama_kelas')->get();
        return Inertia::render('Admin/DataWalikelas/Create', [
            'kelas' => $kelas
        ]);
    }

    public function edit(Walikelas $walikelas)
    {
        $kelas = Kelas::select('id', 'nama_kelas')->get();

        return Inertia::render('Admin/DataWalikelas/Edit', [
            'walikelas' => $walikelas,
            'kelas' => $kelas
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'kelas_id' => 'required|exists:kelas,id',
            'nama_walikelas' => 'required|string|max:255',
        ]);

        Walikelas::create($validated);

        return to_route('admin.data-walikelas')->with('success', 'Walikelas berhasil ditambahkan.');
    }

    public function update(Request $request, Walikelas $walikelas)
    {
        $validated = $request->validate([
            'kelas_id' => 'required|exists:kelas,id',
            'nama_walikelas' => 'required|string|max:255',
        ]);

        $walikelas->update($validated);

        return to_route('admin.data-walikelas')->with('success', 'Walikelas berhasil diperbarui.');
    }

    public function destroy(Walikelas $walikelas)
    {
        $walikelas->delete();

        return to_route('admin.data-walikelas')->with('success', 'Walikelas berhasil dihapus.');
    }
}

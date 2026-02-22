<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class PetugasController extends Controller
{
    public function index()
    {
        // Statistik
        $totalPetugas = User::where('role', 'petugas')->count();

        $petugasAktif = User::where('role', 'petugas')
            ->where('status_aktif', 'aktif')
            ->count();

        $petugasNonaktif = User::where('role', 'petugas')
            ->where('status_aktif', '!=', 'aktif')
            ->count();

        // Data tabel
        $petugas = User::where('role', 'petugas')
            ->select('id', 'nama', 'username', 'status_aktif')
            ->get();

        return Inertia::render('Admin/DataPetugas/Index', [
            'petugas' => $petugas,
            'stats' => [
                'total' => $totalPetugas,
                'aktif' => $petugasAktif,
                'nonaktif' => $petugasNonaktif,
            ]
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/DataPetugas/Create');
    }

    public function edit(User $user)
    {
        return Inertia::render('Admin/DataPetugas/Edit', [
            'petugas' => $user
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required',
            'username' => 'required|unique:users,username',
            'password' => 'required',
        ]);

        User::create([
            'nama' => $validated['nama'],
            'username' => $validated['username'],
            'password' => Hash::make($validated['password']),
            'role' => 'petugas',
            'status_aktif' => 'aktif'
        ]);

        return redirect()->route('admin.data-petugas')
            ->with('success', 'Petugas berhasil ditambahkan.');
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'nama' => 'required',
            'username' => 'required|unique:users,username,' . $user->id,
            'password' => 'nullable',
        ]);

        $data = [
            'nama' => $validated['nama'],
            'username' => $validated['username'],
        ];

        if (!empty($validated['password'])) {
            $data['password'] = Hash::make($validated['password']);
        }

        $user->update($data);

        return redirect()->route('admin.data-petugas')
            ->with('success', 'Petugas berhasil diperbarui.');
    }

    public function destroy(User $user)
    {
        $user->delete();

        return redirect()->route('admin.data-petugas')
            ->with('success', 'Petugas berhasil dihapus.');
    }
}

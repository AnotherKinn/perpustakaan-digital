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
        $petugas = User::where('role', 'petugas')
        // ->select('id', 'nama', 'username');
        ->get()
        ->map(function ($petugas) {
            return [
                'id' => $petugas->id,
                'nama' => $petugas->nama,
                'username' => $petugas->username
            ];
        });

        return Inertia::render('Admin/DataPetugas/Index', [
            'petugas' => $petugas
        ]);
    }

    public function create() {
        return Inertia::render('Admin/DataPetugas/Create');
    }

    public function edit(User $user) {
        return Inertia::render('Admin/DataPetugas/Edit', [
            'petugas' => $user
        ]);
    }

    public function store(Request $request, User $user) {
        $validated = $request->validate([
            'nama' => 'required',
            'username' => 'required',
            'password' => 'required',
        ]);

        $password = Hash::make($validated['password']);
        $user->create([
            'nama' => $validated['nama'],
            'username' => $validated['username'],
            'password' => $password,
            'role' => 'petugas',
            'status_aktif' => 'aktif'
        ]);

        return redirect()->route('admin.data-petugas');
    }

    public function update(Request $request, User $user) {;
        $validated = $request->validate([
            'nama' => 'required',
            'username' => 'required',
            'password' => 'nullable',
        ]);

        if(isset($validated['password'])) {
            $password = Hash::make($validated['password']);
            $user->update([
                'nama' => $validated['nama'],
                'username' => $validated['username'],
                'password' => $password,
                'role' => 'petugas',
                'status_aktif' => 'aktif'
            ]);
        } else {
            $user->update([
                'nama' => $validated['nama'],
                'username' => $validated['username'],
                'role' => 'petugas',
                'status_aktif' => 'aktif'
            ]);
        }

        return redirect()->route('admin.data-petugas');
    }

    public function destroy(User $user) {
        $user->delete();
        return redirect()->route('admin.data-petugas');
    }
}

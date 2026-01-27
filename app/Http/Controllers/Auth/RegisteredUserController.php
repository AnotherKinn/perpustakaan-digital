<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\ProfilSiswa;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate(
        [
            'username' => 'required|max:10',
            'nama' => 'required|string|min:3',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],

        ],
        [
            'username.required' => 'NISN tidak boleh kosong!',
            'username.max' => 'NISN maksimal 10 digit!',
            'nama.required' => 'Nama tidak boleh kosong!',
            'nama.min' => 'Nama minimal terdiri dari 3 huruf',
            'password.required' => 'Password tidak boleh kosong',
            'password.confirmed' => 'Konfirmasi password tidak boleh kosong'
        ]
    );

        User::create([
            'username' => $request->username,
            'nama' => $request->nama,
            'password' => Hash::make($request->password),
            'role' => 'siswa',
            'status_aktif' => 'aktif'
        ]);

        ProfilSiswa::create([
            'siswa_id' => User::where('username', $request->username)->first()->id,
            'kelas_id' => null,
        'jurusan_id' => null,
            'walikelas_id' => null
        ]);

        return redirect()->route('login')->with('success', 'Akun berhasil dibuat!');
    }
}

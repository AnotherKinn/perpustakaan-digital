<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Jurusan;
use App\Models\Kelas;
use App\Models\ProfilSiswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProfilController extends Controller
{
    public function index()
    {
        $dataProfil = ProfilSiswa::with(['siswa', 'kelas', 'jurusan', 'walikelas', 'peminjaman'])
            ->where('siswa_id', Auth::id())
            ->first();

        if (!$dataProfil) {
            return Inertia::render('Siswa/Profil/Index', [
                'dataProfil' => null
            ]);
        }

        $dataFormatted = [
            'id' => $dataProfil->id,
            'nisn' => $dataProfil->siswa->username,
            'nama' => $dataProfil->siswa->nama,
            'point' => $dataProfil->point ?? 0,
            'foto_profil' => $dataProfil->foto_profil ?? null,
            'kelas' => $dataProfil->kelas->nama_kelas ?? "-",
            'jurusan' => $dataProfil->jurusan->nama_jurusan ?? "-",
            'jenis_kelamin' => $dataProfil->jenis_kelamin ?? "-",
            'nomor_telepon' => $dataProfil->nomor_telepon ?? "-",
            'walikelas' => $dataProfil->walikelas->nama_walikelas ?? "-",
            'total_peminjaman' => $dataProfil->peminjaman->jumlah ?? 0,
        ];

        return Inertia::render('Siswa/Profil/Index', [
            'dataProfil' => $dataFormatted
        ]);
    }

    public function edit()
    {
        $profil = ProfilSiswa::with(['siswa', 'kelas', 'jurusan', 'walikelas', 'peminjaman'])
            ->where('siswa_id', Auth::id())
            ->firstOrFail();

        $dataFormatted = [
            'id' => $profil->id,
            'nisn' => $profil->siswa->username,
            'nama' => $profil->siswa->nama,
            'point' => $profil->point,
            'foto_profil' => $profil->foto_profil,
            'kelas_id' => $profil->kelas_id,
            'jurusan_id' => $profil->jurusan_id,
            'jenis_kelamin' => $profil->jenis_kelamin ?? "-",
            'tanggal_lahir' => $profil->tanggal_lahir ? \Carbon\Carbon::parse($profil->tanggal_lahir)->format('Y-m-d') : '',
            'nomor_telepon' => $profil->nomor_telepon ?? "-",
            'walikelas' => $profil->walikelas->nama_walikelas ?? "-",
            'total_peminjaman' => $profil->peminjaman ?? 0
        ];

        $kelas = Kelas::select(['id', 'nama_kelas'])->get();

        $jurusan = Jurusan::select(['id', 'nama_jurusan'])->get();

        return Inertia::render('Siswa/Profil/Edit', [
            'profil' => $dataFormatted,
            'kelas' => $kelas,
            'jurusan' => $jurusan
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'jenis_kelamin' => 'required|in:Laki-laki,Perempuan', // ✅ validasi opsi
            'tanggal_lahir' => 'required|date', // ✅ ubah ke date
            'nomor_telepon' => 'required|string|max:15', // ✅ lebih realistis
            'kelas_id' => 'required|exists:kelas,id',
            'jurusan_id' => 'required|exists:jurusan,id',
            'foto_profil' => 'nullable|image|mimes:jpeg,png,jpg,svg|max:2048',
            'password' => 'nullable|string|min:8', // tambahkan jika perlu
        ]);

        $profil = ProfilSiswa::with('siswa')
            ->where('siswa_id', Auth::id())
            ->firstOrFail();

        // Handle User Data Update (Update Table Users)
        $profil->siswa->update([
            'nama' => $validated['nama'],
            ...isset($validated['password']) ? ['password' => Hash::make($validated['password'])] : []
        ]);

        // Handle foto
        $fotoPath = $profil->foto_profil;

        if ($request->hasFile('foto_profil')) {
            if ($fotoPath) {
                Storage::disk('public')->delete($fotoPath);
            }
            $fotoPath = $request->file('foto_profil')
                ->store('profil_siswa', 'public');
        }


        // Handle Profil Siswa Update (Update Table Profil Siswa)
        $profil->update([
            'jenis_kelamin' => $validated['jenis_kelamin'],
            'tanggal_lahir' => $validated['tanggal_lahir'],
            'nomor_telepon' => $validated['nomor_telepon'],
            'kelas_id' => $validated['kelas_id'],
            'jurusan_id' => $validated['jurusan_id'],
            'foto_profil' => $fotoPath,
        ]);

        return to_route('siswa.profil-saya')->with('success', 'Profil berhasil diperbarui.');
    }
}

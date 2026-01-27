<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Exports\DataSiswaExport;
use Maatwebsite\Excel\Facades\Excel;


class DataSiswaController extends Controller
{
    public function index()
    {
        $users = User::where('role', 'siswa')
            ->with([
                'profil:siswa_id,kelas_id,jurusan_id,walikelas_id,point,nomor_telepon,jenis_kelamin',
                'profil.kelas:id,nama_kelas',
                'profil.jurusan:id,nama_jurusan',
                'profil.walikelas:id,nama_walikelas',
            ])
            ->paginate(10)
            ->through(function (User $user) {
                return [
                    'id' => $user->id,
                    'nama' => $user->nama,
                    'username' => $user->username,
                    'kelas' => $user->profil->kelas->nama_kelas ?? '-',
                    'jurusan' => $user->profil->jurusan->nama_jurusan ?? '-',
                    'walikelas' => $user->profil->walikelas->nama_walikelas ?? '-',
                    'point' => $user->profil->point ?? 0,
                    'nomor_telepon' => $user->profil->nomor_telepon ?? '-',
                    'jenis_kelamin' => $user->profil->jenis_kelamin ?? '-',
                ];
            });


        return Inertia::render('Admin/DataSiswa/Index', [
            'siswa' => $users,
        ]);
    }

    public function export()
    {
        return Excel::download(
            new DataSiswaExport,
            'data-siswa.xlsx'
        );
    }
}

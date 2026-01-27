<?php

namespace App\Exports;

use App\Models\User;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class DataSiswaExport implements FromCollection, WithHeadings, WithMapping
{
    public function collection()
    {
        return User::where('role', 'siswa')
            ->with(['profil.kelas', 'profil.jurusan'])
            ->get();
    }

    public function headings(): array
    {
        return [
            'Nama',
            'Username / NISN',
            'Jenis Kelamin',
            'Kelas',
            'Jurusan',
            'No Telepon',
            'Point',
        ];
    }

    public function map($user): array
    {
        return [
            $user->nama,
            $user->username,
            $user->profil->jenis_kelamin ?? '-',
            $user->profil->kelas->nama_kelas ?? '-',
            $user->profil->jurusan->nama_jurusan ?? '-',
            $user->profil->nomor_telepon ?? '-',
            $user->profil->point ?? 0,
        ];
    }
}

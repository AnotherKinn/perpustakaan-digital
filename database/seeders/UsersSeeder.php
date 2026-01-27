<?php

namespace Database\Seeders;

use App\Models\Buku;
use App\Models\Jurusan;
use App\Models\Kelas;
use App\Models\ProfilSiswa;
use App\Models\User;
use App\Models\Walikelas;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'username' => '1234567890',
            'nama' => 'Aji Pamungkas',
            'role' => 'siswa',
            'password' => Hash::make('password'),
            'status_aktif' => 'aktif'
        ]);

        Kelas::create([
            'nama_kelas' => '10 PPLG 1',
        ]);

        Jurusan::create([
            'nama_jurusan' => 'Pengembangan Perangkat Lunak dan Game',
        ]);

        Walikelas::create([
            'nama_walikelas' => 'Aji Pamungkas',
            'kelas_id' => 1
        ]);

        ProfilSiswa::create([
            'siswa_id' => 1,
            'kelas_id' => 1,
            'jurusan_id' => 1,
            'walikelas_id' => 1
        ]);

        User::create([
            'username' => '1111111111',
            'nama' => 'Petugas Perpus',
            'role' => 'petugas',
            'password' => Hash::make('password'),
            'status_aktif' => 'aktif'
        ]);

        User::create([
            'username' => '0000000000',
            'nama' => 'Admin Perpus',
            'role' => 'admin',
            'password' => Hash::make('password'),
            'status_aktif' => 'aktif'
        ]);
    }
}

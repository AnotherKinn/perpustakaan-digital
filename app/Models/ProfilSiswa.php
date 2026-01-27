<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProfilSiswa extends Model
{
    protected $table = 'profil_siswa';

    protected $fillable = [
        'siswa_id',
        'kelas_id',
        'jurusan_id',
        'walikelas_id',
        'peminjaman_id',
        'point',
        'tanggal_lahir',
        'jenis_kelamin',
        'nomor_telepon',
        'foto_profil',
    ];

     protected $casts = [
        'tanggal_lahir' => 'date',
    ];

    public function siswa() {
        return $this->belongsTo(User::class, 'siswa_id');
    }


    public function kelas() {
        return $this->belongsTo(Kelas::class, 'kelas_id');
    }

    public function jurusan() {
        return $this->belongsTo(Jurusan::class, 'jurusan_id');
    }

    public function walikelas() {
        return $this->belongsTo(Walikelas::class, 'walikelas_id');
    }

    public function peminjaman() {
        return $this->belongsTo(Peminjaman::class, 'peminjaman_id');
    }
}

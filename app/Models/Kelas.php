<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Kelas extends Model
{
    protected $table = 'kelas';

    protected $fillable = [
        'nama_kelas',
    ];


    public function walikelas() {
        return $this->hasOne(Walikelas::class, 'kelas_id');
    }

    public function profil() {
        return $this->hasMany(ProfilSiswa::class, 'kelas_id');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Walikelas extends Model
{
    protected $table = 'walikelas';

    protected $fillable = [
        'nama_walikelas',
        'kelas_id',
    ];

    public function kelas() {
        return $this->belongsTo(Kelas::class, 'kelas_id');
    }

    public function profil() {
        return $this->hasMany(ProfilSiswa::class, 'walikelas_id');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Jurusan extends Model
{
    protected $table = 'jurusan';

    protected $fillable = [
        'nama_jurusan',
    ];

    public function profil() {
        return $this->hasMany(ProfilSiswa::class, 'jurusan_id');
    }
}

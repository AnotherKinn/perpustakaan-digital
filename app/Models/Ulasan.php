<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ulasan extends Model
{
    protected $table = 'ulasan';

    protected $fillable = [
        'peminjaman_id',
        'siswa_id',
        // 'buku_id',
        'ulasan',
        'rating',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'siswa_id');
    }

    // public function buku() {
    //     return $this->belongsTo(Buku::class, 'buku_id');
    // }

    public function peminjaman() {
        return $this->belongsTo(Peminjaman::class, 'peminjaman_id');
    }
}

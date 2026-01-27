<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Buku extends Model
{
    protected $table = 'buku';

    protected $fillable = [
        'judul',
        'cover',
        'penulis',
        'penerbit',
        'tahun_terbit',
        'isbn',
        'kategori_id',
        'deskripsi',
        'rating',
        'stok',
        'status',
        'created_by'
    ];

    public function kategori() {
        return $this->belongsTo(Kategori::class, 'kategori_id');
    }

    public function creator() {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function inventaris() {
        return $this->hasMany(BukuInventaris::class);
    }

    public function ulasan() {
        return $this->hasMany(Ulasan::class, 'id_buku');
    }

    public function peminjaman() {
        return $this->hasMany(Peminjaman::class, 'buku_id');
    }
}

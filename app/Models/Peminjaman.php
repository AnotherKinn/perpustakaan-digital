<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Peminjaman extends Model
{
    protected $table = 'peminjaman';

    protected $fillable = [
        'siswa_id',
        'buku_id',
        'jumlah',
        'tanggal_pinjam',
        'tanggal_jatuh_tempo',
        'tanggal_kembali',
        'status'
    ];

    public function siswa()
    {
        return $this->belongsTo(User::class, 'siswa_id');
    }

    // public function siswa() {
    //     return $this->belongsTo(User::class, 'siswa_id');
    // }

    public function sanksi()
    {
        return $this->hasOne(Sanksi::class);
    }

    public function buku()
    {
        return $this->belongsTo(Buku::class, 'buku_id')->withDefault([
            'judul' => 'Buku Tidak Ditemukan',
            'penulis' => 'N/A',
        ]);
    }

    public function ulasan() {
        return $this->hasOne(Ulasan::class, 'peminjaman_id');
    }

    protected $casts = [
        'buku_id' => 'integer',
        'siswa_id' => 'integer',
        'jumlah' => 'integer',
        'tanggal_pinjam' => 'date',
        'tanggal_jatuh_tempo' => 'date',
        'tanggal_kembali' => 'date',
    ];
}

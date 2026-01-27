<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BukuInventaris extends Model
{
    protected $table = 'buku_inventaris';

    protected $fillable = [
        'buku_id',
        'kode_inventaris',
        'qr_code',
        'status',
        'lokasi_rak'
    ];

    public function buku() {
        return $this->belongsTo(Buku::class, 'buku_id');
    }
}

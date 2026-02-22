<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NotificationTemplate extends Model
{
    protected $fillable = [
        'kode',
        'judul_template',
        'pesan_template',
    ];
}

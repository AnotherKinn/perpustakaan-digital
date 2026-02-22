<?php

use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Log;

Broadcast::channel('siswa.{siswaId}.notifikasi', function ($user, $siswaId) {
    logger()->info('BROADCAST AUTH', [
        'user' => $user?->id,
        'siswaId' => $siswaId,
    ]);

    return (int) $user?->id === (int) $siswaId;
});



Broadcast::channel('petugas.notifikasi', function ($user) {
    return $user->role === 'petugas';
});

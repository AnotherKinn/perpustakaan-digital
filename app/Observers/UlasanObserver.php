<?php

namespace App\Observers;

use App\Models\Buku;
use App\Models\Peminjaman;
use App\Models\Ulasan;

class UlasanObserver
{
    protected function updateRating(Ulasan $ulasan): void
    {
        $peminjaman = Peminjaman::find($ulasan->peminjaman_id);

        if (!$peminjaman || !$peminjaman->buku_id) {
            return;
        }

        $bukuId = $peminjaman->buku_id;

        $avg = Ulasan::whereHas('peminjaman', function ($q) use ($bukuId) {
            $q->where('buku_id', $bukuId);
        })->avg('rating');

        Buku::where('id', $bukuId)->update([
            'rating' => round($avg ?: 0, 2),
        ]);
    }

    public function created(Ulasan $ulasan): void
    {
        $this->updateRating($ulasan);
    }

    public function updated(Ulasan $ulasan): void
    {
        $this->updateRating($ulasan);
    }

    public function deleted(Ulasan $ulasan): void
    {
        $this->updateRating($ulasan);
    }
}

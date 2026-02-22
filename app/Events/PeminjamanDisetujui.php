<?php

namespace App\Events;

use App\Models\Peminjaman;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class PeminjamanDisetujui implements ShouldBroadcastNow
{
    use Dispatchable, SerializesModels;

    public Peminjaman $peminjaman;

    public function __construct(Peminjaman $peminjaman)
    {
        $this->peminjaman = $peminjaman;
    }

    public function broadcastOn(): PrivateChannel
    {
        // Private channel per siswa
        return new PrivateChannel('siswa.' . $this->peminjaman->siswa_id . '.notifikasi');
    }

    public function broadcastWith(): array
    {
        return [
            'peminjaman_id' => $this->peminjaman->id,
            'judul_buku' => $this->peminjaman->buku->judul,
            'status' => 'disetujui',
        ];
    }

    public function broadcastAs(): string
    {
        return 'peminjaman.disetujui';
    }
}


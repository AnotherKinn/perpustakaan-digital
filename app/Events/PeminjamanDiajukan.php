<?php

namespace App\Events;

use App\Models\Peminjaman;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class PeminjamanDiajukan implements ShouldBroadcast
{
    use Dispatchable, SerializesModels;

    public function __construct(public Peminjaman $peminjaman)
    {
        Log::info('🔥 EVENT PEMINJAMAN BROADCAST', [
            'id' => $peminjaman->id
        ]);
    }

    public function broadcastOn(): Channel
    {
        return new Channel('petugas.notifikasi');
    }

    public function broadcastAs(): string
    {
        return 'peminjaman.diajukan';
    }

    public function broadcastWith(): array
    {
        return [
            'peminjaman_id' => $this->peminjaman->id,
            'nama_siswa' => $this->peminjaman->siswa->nama,
            'judul_buku' => $this->peminjaman->buku->judul,
            'jumlah' => $this->peminjaman->jumlah,
        ];
    }
}


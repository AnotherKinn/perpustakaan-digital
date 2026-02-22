<?php

namespace App\Events;

use App\Models\Peminjaman;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class PengembalianDikonfirmasi implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public Peminjaman $peminjaman;

    public function __construct(Peminjaman $peminjaman)
    {
        $this->peminjaman = $peminjaman;
    }

    public function broadcastOn(): PrivateChannel
    {
        return new PrivateChannel(
            'siswa.' . $this->peminjaman->siswa_id . '.notifikasi'
        );
    }

    public function broadcastAs(): string
    {
        return 'pengembalian.dikonfirmasi';
    }

    public function broadcastWith(): array
    {
        return [
            'peminjaman_id' => $this->peminjaman->id,
            'judul_buku'    => $this->peminjaman->buku->judul,
            'status'        => 'selesai',
        ];
    }
}

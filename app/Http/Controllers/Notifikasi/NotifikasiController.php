<?php

namespace App\Http\Controllers\Notifikasi;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use App\Models\NotificationTemplate;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class NotifikasiController extends Controller
{
    /**
     * Menampilkan daftar notifikasi user login
     */
    public function index()
    {
        $user = Auth::user();

        $notifications = Notification::where('user_id', Auth::id())
            ->latest()
            ->get()
            ->map(function ($notif) {
                $template = NotificationTemplate::where('kode', $notif->kode_template)->first();

                return [
                    'id' => $notif->id,
                    'kode_template' => $notif->kode_template,
                    'judul' => $template?->judul_template,
                    'pesan' => $template
                        ? $this->renderPesan($template->pesan_template, $notif->data)
                        : null,
                    'data' => $notif->data,
                    'action_url' => $this->resolveAction(
                        $notif->kode_template,
                        $notif->data
                    ),
                    'created_at' => $notif->created_at->toISO8601String(),
                ];
            });

        return Inertia::render(
            "Notifikasi/" . ucfirst($user->role) . "/Index",
            ['notifications' => $notifications]
        );
    }

    /**
     * Detail notifikasi (opsional, kalau mau halaman detail)
     */
    public function show($id)
    {
        $user = Auth::user();

        $notif = Notification::where('id', $id)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        $template = NotificationTemplate::where('kode', $notif->kode_template)->first();

        // dd($this->renderPesan($template->pesan_template, $notif->data));


        return Inertia::render('Notifikasi/' . ucfirst($user->role) . '/Show', [
            'notification' => [
                'id' => $notif->id,
                'kode_template' => $notif->kode_template,
                'judul' => $template?->judul_template,
                'pesan' => $template
                    ? $this->renderPesan($template->pesan_template, $notif->data)
                    : null,
                'data' => $notif->data,
                'action_url' => $this->resolveAction(
                    $notif->kode_template,
                    $notif->data
                ),
                'created_at' => $notif->created_at->toDateTimeString(),
            ],
        ]);
    }

    /**
     * Render pesan dari template + data
     */
    private function renderPesan(string $template, array $data): string
    {
        return preg_replace_callback('/\{(.*?)\}/', function ($matches) use ($data) {
            $key = $matches[1];
            return $data[$key] ?? $matches[0];
        }, $template);
    }

    /**
     * Menentukan tujuan klik notifikasi
     */
    private function resolveAction(string $kode, array $data): ?string
    {
        return match ($kode) {
            'PEMINJAMAN_DIAJUKAN' =>
            // route('petugas.peminjaman.show', $data['peminjaman_id']),
            route('petugas.validasi-peminjaman'),

            'PEMINJAMAN_DISETUJUI' =>
            route('siswa.buku-saya'),

            'PEMINJAMAN_DITOLAK' =>
            route('siswa.riwayat-peminjaman'),

            'PEMINJAMAN_DIVALIDASI' =>
            route('siswa.riwayat-peminjaman'),

            'PENGEMBALIAN_DIKONFIRMASI' =>
            route('siswa.riwayat-peminjaman'),

            'PENGEMBALIAN_BUKU' =>
            route('siswa.buku-saya'),

            'RANKING_TERBAIK' =>
            route('siswa.reward'),

            default => null,
        };
    }

    public function destroy($id)
    {
        $notif = Notification::where('id', $id)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        $notif->delete();

        return redirect()
            ->route('notifikasi.index')
            ->with('success', 'Notifikasi berhasil dihapus.');
    }
}

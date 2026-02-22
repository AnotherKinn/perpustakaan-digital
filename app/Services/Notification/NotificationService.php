<?php

namespace App\Services\Notification;

use App\Events\NotifikasiDikirim;
use App\Models\Notification;
use App\Models\NotificationTemplate;
use App\Models\User;

class NotificationService
{
    public static function send(User $user, string $kode, array $data = []): Notification
    {
        $template = NotificationTemplate::where('kode', $kode)->firstOrFail();

        $judul = NotificationTemplateRenderer::render(
            $template->judul_template,
            $data
        );

        $pesan = NotificationTemplateRenderer::render(
            $template->pesan_template,
            $data
        );

        $notification = Notification::create([
            'user_id' => $user->id,
            'kode_template' => $kode,
            'judul' => $judul,
            'pesan' => $pesan,
            'data' => $data,
        ]);

        broadcast(new NotifikasiDikirim($notification))->toOthers();

        return $notification;
    }
}

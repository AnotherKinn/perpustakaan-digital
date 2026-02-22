<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users', 'id')->cascadeOnDelete();
            $table->string('kode_template');
            $table->string('judul');
            $table->text('pesan');
            $table->json('data')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'kode_template']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};

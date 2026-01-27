<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('peminjaman', function (Blueprint $table) {
            $table->enum('status', ['menunggu_validasi', 'dipinjam', 'ditolak', 'dikembalikan', 'terlambat'])->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('peminjaman', function (Blueprint $table) {
            if (Schema::hasColumn('peminjaman', 'status')) {
                $table->dropColumn('status');
                $table->enum('status', ['dipinjam', 'dikembalikan', 'terlambat']);
            }
        });
    }
};

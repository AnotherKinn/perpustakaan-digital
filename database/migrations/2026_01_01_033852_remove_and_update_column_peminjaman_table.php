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
            $table->dropForeign(['petugas_id']);

            $table->dropColumn([
                'petugas_id'
            ]);
            $table->integer('jumlah')->default(1);
            $table->foreignId('buku_id')->constrained('buku', 'id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('peminjaman', function (Blueprint $table) {
            $table->unsignedBigInteger('inventaris_id')->nullable()->change();
            $table->unsignedBigInteger('petugas_id')->nullable()->change();

            $table->foreignId('inventaris_id')->constrained('buku_inventaris', 'id');
            $table->foreignId('petugas_id')->constrained('users', 'id');
        });
    }
};

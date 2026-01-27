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
        Schema::table('ulasan', function (Blueprint $table) {
            if (Schema::hasColumn('ulasan', 'buku_id')) {

                // DROP FK DENGAN NAMA SEBENARNYA
                $table->dropForeign('ulasan_id_buku_foreign');

                // BARU DROP KOLOM
                $table->dropColumn('buku_id');
            }
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('ulasan', function (Blueprint $table) {
            $table->foreignId('buku_id')
                ->after('id')
                ->constrained('buku')
                ->cascadeOnDelete();
        });
    }
};

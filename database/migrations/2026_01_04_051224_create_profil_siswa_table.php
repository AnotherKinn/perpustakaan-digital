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
        Schema::create('profil_siswa', function (Blueprint $table) {
            $table->id();
            $table->foreignId('siswa_id')->constrained('users', 'id');
            $table->foreignId('kelas_id')->constrained('kelas', 'id');
            $table->foreignId('jurusan_id')->constrained('jurusan', 'id');
            $table->foreignId('walikelas_id')->constrained('walikelas', 'id');
            $table->foreignId('peminjaman_id')->nullable()->constrained('peminjaman', 'id');
            $table->unsignedInteger('point')->default(0);
            $table->date('tanggal_lahir')->nullable();
            $table->enum('jenis_kelamin', ['Laki-laki', 'Perempuan'])->nullable();
            $table->string('nomor_telepon')->nullable();
            $table->string('foto_profil')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('profil_siswa');
    }
};

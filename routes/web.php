<?php

use App\Http\Controllers\Admin\DashboardController as DashboardAdminController;
use App\Http\Controllers\Admin\DataSiswaController;
use App\Http\Controllers\Admin\KategoriController as AdminKategoriController;
use App\Http\Controllers\Admin\BukuController as AdminBukuController;
use App\Http\Controllers\Admin\KelasController as AdminKelasController;
use App\Http\Controllers\Admin\JurusanController as AdminJurusanController;
use App\Http\Controllers\Admin\PetugasController;
use App\Http\Controllers\Admin\RiwayatPeminjamanController as AdminRiwayatPeminjamanController;
use App\Http\Controllers\Admin\VerifikasiBukuController;
use App\Http\Controllers\Admin\WalikelasController as AdminWalikelasController;
use App\Http\Controllers\Notifikasi\NotifikasiController;
use App\Http\Controllers\Petugas\BukuController as PetugasBukuController;
use App\Http\Controllers\Petugas\DashboardController as DashboardPetugasController;
use App\Http\Controllers\Petugas\DataPeminjamanController;
use App\Http\Controllers\Petugas\JurusanController;
use App\Http\Controllers\Petugas\KategoriController;
use App\Http\Controllers\Petugas\KelasController;
use App\Http\Controllers\Petugas\ProfilController as PetugasProfilController;
use App\Http\Controllers\Petugas\RiwayatPeminjamanController;
use App\Http\Controllers\Petugas\ValidasiPeminjamanController;
use App\Http\Controllers\Petugas\WalikelasController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Siswa\BukuController as SiswaBukuController;
use App\Http\Controllers\Siswa\RiwayatPeminjamanController as SiswaRiwayatController;
use App\Http\Controllers\Siswa\BukuSayaController;
use App\Http\Controllers\Siswa\DashboardController as DashboardSiswaController;
use App\Http\Controllers\Siswa\EbookController;
use App\Http\Controllers\Siswa\ProfilController;
use App\Http\Controllers\Siswa\RiwayatPeminjamanController as SiswaRiwayatPeminjamanController;
use App\Http\Controllers\Siswa\UlasanController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::prefix('admin')->middleware(['auth', 'checkRole:admin'])->group(function () {
    Route::get('/dashboard', [DashboardAdminController::class, 'index'])->name('dashboard.admin');

    Route::get('/data-petugas', [PetugasController::class, 'index'])->name('admin.data-petugas');
    Route::get('/data-petugas/create', [PetugasController::class, 'create'])->name('admin.data-petugas.create');
    Route::get('/data-petugas/{user}/edit', [PetugasController::class, 'edit'])->name('admin.data-petugas.edit');
    Route::post('/data-petugas', [PetugasController::class, 'store'])->name('admin.data-petugas.store');
    Route::put('/data-petugas/{user}', [PetugasController::class, 'update'])->name('admin.data-petugas.update');
    Route::delete('/data-petugas/{user}/destroy', [PetugasController::class, 'destroy'])->name('admin.data-petugas.destroy');

    Route::get('/data-siswa', [DataSiswaController::class, 'index'])->name('admin.data-siswa');
    Route::get('/data-siswa/export', [DataSiswaController::class, 'export'])
        ->name('admin.data-siswa.export');

    Route::get('/data-walikelas', [AdminWalikelasController::class, 'index'])->name('admin.data-walikelas');
    Route::get('/data-walikelas/create', [AdminWalikelasController::class, 'create'])->name('admin.data-walikelas.create');
    Route::get('/data-walikelas/{walikelas}/edit', [AdminWalikelasController::class, 'edit'])->name('admin.data-walikelas.edit');
    Route::post('/data-walikelas', [AdminWalikelasController::class, 'store'])->name('admin.data-walikelas.store');
    Route::put('/data-walikelas/{walikelas}', [AdminWalikelasController::class, 'update'])->name('admin.data-walikelas.update');
    Route::delete('/data-walikelas/{walikelas}', [AdminWalikelasController::class, 'destroy'])->name('admin.data-walikelas.destroy');

    // Manajemen Route Data Kategori
    Route::get('/data-kategori', [AdminKategoriController::class, 'index'])->name('admin.data-kategori');
    Route::get('/data-kategori/create', [AdminKategoriController::class, 'create'])->name('admin.data-kategori.create');
    Route::get('/data-kategori/{kategori}/edit', [AdminKategoriController::class, 'edit'])->name('admin.data-kategori.edit');
    Route::post('/data-kategori', [AdminKategoriController::class, 'store'])->name('admin.data-kategori.store');
    Route::put('/data-kategori/{kategori}', [AdminKategoriController::class, 'update'])->name('admin.data-kategori.update');
    Route::delete('/data-kategori/{kategori}', [AdminKategoriController::class, 'destroy'])->name('admin.data-kategori.destroy');

    // Manajemn Route Data Buku
    Route::get('/data-buku', [AdminBukuController::class, 'index'])->name('admin.data-buku');
    Route::get('/data-buku/create', [AdminBukuController::class, 'create'])->name('admin.data-buku.create');
    Route::get('/data-buku/{buku}/edit', [AdminBukuController::class, 'edit'])->name('admin.data-buku.edit');
    Route::post('/data-buku', [AdminBukuController::class, 'store'])->name('admin.data-buku.store');
    Route::put('/data-buku/{buku}', [AdminBukuController::class, 'update'])->name('admin.data-buku.update');
    Route::delete('/data-buku/{buku}', [AdminBukuController::class, 'destroy'])->name('admin.data-buku.destroy');

    // Manajemen Route Data Kelas
    Route::get('/data-kelas', [AdminKelasController::class, 'index'])->name('admin.data-kelas');
    Route::get('/data-kelas/create', [AdminKelasController::class, 'create'])->name('admin.data-kelas.create');
    Route::get('/data-kelas/{kelas}/edit', [AdminKelasController::class, 'edit'])->name('admin.data-kelas.edit');
    Route::post('/data-kelas', [AdminKelasController::class, 'store'])->name('admin.data-kelas.store');
    Route::put('/data-kelas/{kelas}', [AdminKelasController::class, 'update'])->name('admin.data-kelas.update');
    Route::delete('/data-kelas/{kelas}', [AdminKelasController::class, 'destroy'])->name('admin.data-kelas.destroy');

    // Manajemen Route Data Jurusan
    Route::get('/data-jurusan', [AdminJurusanController::class, 'index'])->name('admin.data-jurusan');
    Route::get('/data-jurusan/create', [AdminJurusanController::class, 'create'])->name('admin.data-jurusan.create');
    Route::get('/data-jurusan/{jurusan}/edit', [AdminJurusanController::class, 'edit'])->name('admin.data-jurusan.edit');
    Route::post('/data-jurusan', [AdminJurusanController::class, 'store'])->name('admin.data-jurusan.store');
    Route::put('/data-jurusan/{jurusan}', [AdminJurusanController::class, 'update'])->name('admin.data-jurusan.update');
    Route::delete('/data-jurusan/{jurusan}', [AdminJurusanController::class, 'destroy'])->name('admin.data-jurusan.destroy');

    // Manajemen Verifikasi Data Buku
    // Di dalam group admin
    Route::get('/verifikasi-buku', [VerifikasiBukuController::class, 'index'])
        ->name('admin.verifikasi-buku');

    Route::get('/verifikasi-buku/{buku}', [VerifikasiBukuController::class, 'show'])->name('admin.verifikasi-buku.show');

    Route::post('/verifikasi-buku/{buku}/verify', [VerifikasiBukuController::class, 'verify'])
        ->name('admin.verifikasi-buku.verify');

    Route::post('/verifikasi-buku/{buku}/reject', [VerifikasiBukuController::class, 'reject'])
        ->name('admin.verifikasi-buku.reject');

    Route::get('/riwayat-peminjaman', [AdminRiwayatPeminjamanController::class, 'index'])->name('admin.riwayat-peminjaman');
});

Route::prefix('petugas')->middleware(['auth', 'checkRole:petugas'])->group(function () {
    Route::get('/profil', [PetugasProfilController::class, 'index'])
        ->name('petugas.profil');

    Route::get('/dashboard', [DashboardPetugasController::class, 'index'])->name('dashboard.petugas');

    Route::get('/data-siswa', function () {
        return Inertia::render('Petugas/DataSiswa/Index');
    })->name('petugas.data-siswa');

    // Manajemen Data Kelas
    Route::get('/data-kelas', [KelasController::class, 'index'])->name('petugas.data-kelas');
    Route::get('/data-kelas/create', [KelasController::class, 'create'])->name('petugas.data-kelas.create');
    Route::get('/data-kelas/{kelas}/edit', [KelasController::class, 'edit'])->name('petugas.data-kelas.edit');
    Route::post('/data-kelas', [KelasController::class, 'store'])->name('petugas.data-kelas.store');
    Route::put('/data-kelas/{kelas}', [KelasController::class, 'update'])->name('petugas.data-kelas.update');
    Route::delete('/data-kelas/{kelas}', [KelasController::class, 'destroy'])->name('petugas.data-kelas.destroy');

    // Manajemen Data Jurusan
    Route::get('/data-jurusan', [JurusanController::class, 'index'])->name('petugas.data-jurusan');
    Route::get('/data-jurusan/create', [JurusanController::class, 'create'])->name('petugas.data-jurusan.create');
    Route::get('/data-jurusan/{jurusan}/edit', [JurusanController::class, 'edit'])->name('petugas.data-jurusan.edit');
    Route::post('/data-jurusan', [JurusanController::class, 'store'])->name('petugas.data-jurusan.store');
    Route::put('/data-jurusan/{jurusan}', [JurusanController::class, 'update'])->name('petugas.data-jurusan.update');
    Route::delete('/data-jurusan/{jurusan}', [JurusanController::class, 'destroy'])->name('petugas.data-jurusan.destroy');

    Route::get('/data-buku', [PetugasBukuController::class, 'index'])->name('petugas.data-buku');
    Route::get('/data-buku/create', [PetugasBukuController::class, 'create'])->name('petugas.data-buku.create');
    Route::get('/petugas/data-buku/{buku}/edit', [PetugasBukuController::class, 'edit'])
        ->name('petugas.data-buku.edit');
    Route::post('/data-buku', [PetugasBukuController::class, 'store'])->name('petugas.data-buku.store');
    Route::put('/data-buku/{buku}', [PetugasBukuController::class, 'update'])->name('petugas.data-buku.update');
    Route::delete('/data-buku/{buku}', [PetugasBukuController::class, 'destroy'])->name('petugas.data-buku.destroy');

    Route::get('/data-peminjaman', [DataPeminjamanController::class, 'index'])->name('petugas.data-peminjaman');
    Route::put('/data-peminjaman/konfirmasi/{peminjaman}', [DataPeminjamanController::class, 'confirmation'])->name('petugas.data-peminjaman.konfirmasi');

    Route::get('/kategori', [KategoriController::class, 'index'])->name('petugas.data-kategori');
    Route::get('/kategori/create', [KategoriController::class, 'create'])->name('petugas.data-kategori.create');
    Route::get('/kategori/{kategori}/edit', [KategoriController::class, 'edit'])->name('petugas.data-kategori.edit');
    Route::post('/kategori', [KategoriController::class, 'store'])->name('petugas.data-kategori.store');
    Route::put('/kategori/{kategori}', [KategoriController::class, 'update'])->name('petugas.data-kategori.update');
    Route::delete('/kategori/{kategori}', [KategoriController::class, 'destroy'])->name('petugas.data-kategori.destroy');

    Route::get('/validasi-peminjaman', [ValidasiPeminjamanController::class, 'index'])->name('petugas.validasi-peminjaman');
    Route::get('/validasi-peminjaman/{peminjaman}/detail', [ValidasiPeminjamanController::class, 'show'])->name('petugas.validasi-peminjaman.detail');
    Route::put('/validasi-peminjaman/{peminjaman}/validate', [ValidasiPeminjamanController::class, 'validate'])->name('petugas.validasi-peminjaman.validate');
    Route::put('/validasi-peminjaman/{peminjaman}/reject', [ValidasiPeminjamanController::class, 'reject'])->name('petugas.validasi-peminjaman.reject');

    // Route::get('/riwayat-peminjaman', [RiwayatPeminjamanController::class, 'index'])->name('petugas.riwayat-peminjaman');

    // Filter berdasarkan status
    Route::get('/riwayat-peminjaman', [RiwayatPeminjamanController::class, 'index'])
        ->name('petugas.riwayat-peminjaman');

    Route::get('/riwayat-peminjaman/export', [RiwayatPeminjamanController::class, 'export'])
        ->name('petugas.riwayat-peminjaman.export');
});


Route::prefix('siswa')->middleware(['auth', 'checkRole:siswa'])->group(function () {
    Route::get('/dashboard', [DashboardSiswaController::class, 'index'])->name('dashboard.siswa');

    // Route::get('/dashboard', function () {
    //     return Inertia::render('Siswa/Dashboard');
    // })->name('siswa.dashboard');

    Route::get('/buku-saya', [BukuSayaController::class, 'index'])->name('siswa.buku-saya');
    // routes/web.php
    Route::post('/perpanjang-peminjaman', [BukuSayaController::class, 'perpanjang'])
        ->name('siswa.perpanjang-peminjaman');

    Route::get('/daftar-buku', [SiswaBukuController::class, 'index'])->name('siswa.daftar-buku');

    // Dummy Detail Book
    Route::get('buku/detail', function () {
        return Inertia::render('Siswa/Buku/DetailBuku');
    })->name('dummy.detail-buku');
    Route::get('/daftar-buku/{id}', [SiswaBukuController::class, 'show'])->name('siswa.daftar-buku.show');
    Route::get('daftar-buku/{buku}/form-peminjaman', [SiswaBukuController::class, 'create'])->name('siswa.peminjaman.create');
    Route::post('/peminjaman', [SiswaBukuController::class, 'store'])->name('siswa.peminjaman.store');

    // Manajemen Route E-Book
    Route::get('/e-book', [EbookController::class, 'index'])->name('siswa.e-book');
    Route::get('/e-book/{olid}', [EbookController::class, 'read'])->name('siswa.e-book.read');

    // Route Manajemen Ulasan
    Route::post('/ulasan', [SiswaRiwayatPeminjamanController::class, 'storeUlasan'])->name('siswa.ulasan.store');

    // Dummy Riwayat
    Route::get('/riwayat', [SiswaRiwayatController::class, 'index'])->name('siswa.riwayat-peminjaman');

    // Manajemen Ulasan
    Route::post('/ulasan/store', [UlasanController::class, 'store'])->name('siswa.ulasan.store');

    Route::get('/profil-saya', [ProfilController::class, 'index'])->name('siswa.profil-saya');
    Route::get('/edit-profil', [ProfilController::class, 'edit'])->name('siswa.edit-profil');
    Route::put('/profil-saya/update', [ProfilController::class, 'update'])->name('siswa.update-profil');

    // Di dalam group siswa
    Route::get('/bukti-peminjaman/{peminjaman}/download', [SiswaRiwayatController::class, 'downloadBukti'])
        ->name('siswa.bukti-peminjaman.download');
});

// Manajemen Notifikasi
Route::middleware(['auth'])->group(function () {
    Route::get('/notifikasi', [NotifikasiController::class, 'index'])
        ->name('notifikasi.index');

    Route::get('/notifikasi/{id}', [NotifikasiController::class, 'show'])
        ->name('notifikasi.show');
    Route::delete('/notifikasi/{id}', [NotifikasiController::class, 'destroy'])
    ->name('notifikasi.destroy');
});

require __DIR__ . '/auth.php';

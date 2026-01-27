<?php

// app/Http/Controllers/Admin/DashboardController.php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Buku;
use App\Models\Peminjaman;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        // Buku menunggu verifikasi
        $bukuMenungguVerifikasi = Buku::where('status', 'diajukan')->count();

        // Peminjaman menunggu validasi
        $peminjamanMenungguValidasi = Peminjaman::where('status', 'menunggu_validasi')->count();

        // Total pengguna
        $totalPengguna = User::count();

        // Total buku yang sudah disetujui
        $totalBukuDisetujui = Buku::where('status', 'disetujui')->count();

        return Inertia::render('Admin/Dashboard', [
            'bukuMenungguVerifikasi' => $bukuMenungguVerifikasi,
            'peminjamanMenungguValidasi' => $peminjamanMenungguValidasi,
            'totalPengguna' => $totalPengguna,
            'totalBukuDisetujui' => $totalBukuDisetujui,
        ]);
    }
}

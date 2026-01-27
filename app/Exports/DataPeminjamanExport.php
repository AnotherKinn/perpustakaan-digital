<?php

namespace App\Exports;

use App\Models\Peminjaman;
use Maatwebsite\Excel\Concerns\FromCollection;

class DataPeminjamanExport implements FromCollection
{
    /**
    * @return \Illuminate\Support\Collection
    */
    public function collection()
    {
       return Peminjaman::with(['siswa', 'buku'])
       ->get();
    }

    public function headings(): array
    {
        return [
            'Nama',
            'Kelas',
            'Judul Buku',
            'Tanggal Pinjam',
            'Tanggal Jatuh Tempo',
            'Tanggal Kembali',
            'Jumlah',
            'Status',
        ];
    }

    public function map($peminjaman): array
    {
        return [
            $peminjaman->siswa->nama,
            $peminjaman->siswa->profil->kelas->nama_kelas,
            $peminjaman->buku->judul,
            $peminjaman->tanggal_pinjam,
            $peminjaman->tanggal_jatuh_tempo,
            $peminjaman->tanggal_kembali,
            $peminjaman->jumlah,
            $peminjaman->status,
        ];
    }
}

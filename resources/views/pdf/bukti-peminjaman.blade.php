<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Bukti Peminjaman</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { font-size: 24px; font-weight: bold; color: #1e40af; }
        .section { margin-bottom: 20px; }
        .label { font-weight: bold; width: 150px; display: inline-block; }
        .value { display: inline-block; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f3f4f6; }
        .footer { margin-top: 30px; text-align: center; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">PERPUSTAKAAN DIGITAL</div>
        <h2>Bukti Peminjaman Buku</h2>
    </div>

    <div class="section">
        <h3>Data Peminjam</h3>
        <p><span class="label">Nama:</span> <span class="value">{{ $peminjaman->siswa->nama }}</span></p>
        <p><span class="label">NISN:</span> <span class="value">{{ $peminjaman->siswa->username }}</span></p>
        <p><span class="label">Kelas:</span> <span class="value">{{ $peminjaman->siswa->profil?->kelas?->nama_kelas ?? '-' }}</span></p>
    </div>

    <div class="section">
        <h3>Data Buku</h3>
        <p><span class="label">Judul:</span> <span class="value">{{ $peminjaman->buku->judul }}</span></p>
        <p><span class="label">Penulis:</span> <span class="value">{{ $peminjaman->buku->penulis }}</span></p>
        <p><span class="label">ISBN:</span> <span class="value">{{ $peminjaman->buku->isbn ?? '-' }}</span></p>
    </div>

    <div class="section">
        <h3>Detail Peminjaman</h3>
        <p><span class="label">ID Peminjaman:</span> <span class="value">#{{ $peminjaman->id }}</span></p>
        <p><span class="label">Tanggal Pinjam:</span> <span class="value">{{ \Carbon\Carbon::parse($peminjaman->tanggal_pinjam)->format('d M Y') }}</span></p>
        <p><span class="label">Jatuh Tempo:</span> <span class="value">{{ \Carbon\Carbon::parse($peminjaman->tanggal_jatuh_tempo)->format('d M Y') }}</span></p>
        <p><span class="label">Jumlah Buku:</span> <span class="value">{{ $peminjaman->jumlah }} eksemplar</span></p>
        <p><span class="label">Status:</span> <span class="value">{{ ucfirst(str_replace('_', ' ', $peminjaman->status)) }}</span></p>
    </div>

    <div class="footer">
        <p>Dokumen ini dicetak pada {{ now()->format('d M Y H:i') }} | Perpustakaan Digital SMKN 1 Gunung Putri</p>
    </div>
</body>
</html>

<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'username',
        'nama',
        'password',
        'role',
        'status_aktif'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function peminjaman() {
        return $this->hasMany(Peminjaman::class, 'siswa_id');
    }

    public function ulasan() {
        return $this->hasMany(Ulasan::class, 'siswa_id');
    }

    public function creator() {
        return $this->hasMany(Buku::class, 'created_by');
    }

    public function profil() {
        return $this->hasOne(ProfilSiswa::class, 'siswa_id');
    }
}

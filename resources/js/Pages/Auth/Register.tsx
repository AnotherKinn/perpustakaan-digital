// resources/js/Pages/Auth/Register.tsx
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { FaSpinner } from 'react-icons/fa';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        nama: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
                <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden">

                    {/* LEFT SIDE */}
                    <div className="hidden lg:flex flex-col justify-center p-12 text-white bg-gradient-to-r from-[#002A8C] to-[#4C0182]">
                        <h1 className="text-4xl font-bold mb-6 leading-tight">
                            Bergabung Bersama Kami
                        </h1>

                        <p className="text-white/90 text-lg mb-10">
                            Daftarkan akun untuk mulai mengakses sistem
                            Perpustakaan Digital.
                        </p>

                        {/* <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                            <p className="text-sm text-white/80">
                                Kelola buku, lakukan peminjaman, dan akses
                                berbagai fitur sistem dengan mudah.
                            </p>
                        </div> */}
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="p-8 lg:p-12">
                        <h2 className="text-3xl font-semibold text-gray-800 mb-2">
                            Buat Akun Baru
                        </h2>
                        <p className="text-sm text-gray-500 mb-8">
                            Isi data berikut untuk melakukan pendaftaran
                        </p>

                        <form onSubmit={submit} className="space-y-5">

                            {/* Username */}
                            <div>
                                <InputLabel htmlFor="username" value="NISN" />
                                <TextInput
                                    id="username"
                                    name="username"
                                    value={data.username}
                                    className="mt-1 block w-full rounded-xl border-gray-300 focus:border-[#002A8C] focus:ring-2 focus:ring-[#002A8C]/30 transition"
                                    autoComplete="username"
                                    onChange={(e) => setData('username', e.target.value)}
                                    required
                                />
                                <InputError message={errors.username} />
                            </div>

                            {/* Nama */}
                            <div>
                                <InputLabel htmlFor="nama" value="Nama Lengkap" />
                                <TextInput
                                    id="nama"
                                    name="nama"
                                    value={data.nama}
                                    className="mt-1 block w-full rounded-xl border-gray-300 focus:border-[#002A8C] focus:ring-2 focus:ring-[#002A8C]/30 transition"
                                    autoComplete="name"
                                    onChange={(e) => setData('nama', e.target.value)}
                                    required
                                />
                                <InputError message={errors.nama} />
                            </div>

                            {/* Password */}
                            <div>
                                <InputLabel htmlFor="password" value="Password" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className="mt-1 block w-full rounded-xl border-gray-300 focus:border-[#002A8C] focus:ring-2 focus:ring-[#002A8C]/30 transition"
                                    autoComplete="new-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    required
                                />
                                <InputError message={errors.password} />
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <InputLabel
                                    htmlFor="password_confirmation"
                                    value="Konfirmasi Password"
                                />
                                <TextInput
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    value={data.password_confirmation}
                                    className="mt-1 block w-full rounded-xl border-gray-300 focus:border-[#002A8C] focus:ring-2 focus:ring-[#002A8C]/30 transition"
                                    autoComplete="new-password"
                                    onChange={(e) =>
                                        setData('password_confirmation', e.target.value)
                                    }
                                    required
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all duration-300 text-white
                                ${
                                    processing
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-[#002A8C] to-[#4C0182] hover:opacity-90 hover:shadow-lg'
                                }`}
                            >
                                {processing && (
                                    <FaSpinner className="animate-spin" />
                                )}
                                {processing ? 'Memproses...' : 'Daftar'}
                            </button>

                            {/* Link Login */}
                            <p className="text-sm text-center text-gray-600 mt-6">
                                Sudah punya akun?{' '}
                                <Link
                                    href={route('login')}
                                    className="font-semibold bg-gradient-to-r from-[#002A8C] to-[#4C0182] bg-clip-text text-transparent hover:opacity-80"
                                >
                                    Login di sini
                                </Link>
                            </p>

                        </form>
                    </div>
                </div>

                {/* Loading Overlay */}
                {processing && (
                    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
                        <div className="bg-white rounded-2xl p-6 text-center shadow-xl">
                            <FaSpinner className="animate-spin text-3xl mx-auto mb-3 text-[#002A8C]" />
                            <p className="text-sm text-gray-600">
                                Membuat akun...
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </GuestLayout>
    );
}

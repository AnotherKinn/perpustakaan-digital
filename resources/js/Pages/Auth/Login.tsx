// resources/js/Pages/Auth/Login.tsx
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { FaSpinner } from 'react-icons/fa';

export default function Login({ status }: { status?: string }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            preserveScroll: true,
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Login" />

            <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
                <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden">

                    {/* LEFT SIDE */}
                    <div className="hidden lg:flex flex-col justify-center p-12 text-white bg-gradient-to-r from-[#002A8C] to-[#4C0182]">
                        <h1 className="text-4xl font-bold mb-6 leading-tight">
                            Perpustakaan Digital
                        </h1>

                        <p className="text-white/90 text-lg mb-10">
                            Akses buku, kelola peminjaman, dan temukan
                            pengetahuan tanpa batas di mana saja dan kapan saja.
                        </p>

                        {/* <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                            <p className="text-sm text-white/80">
                                Sistem manajemen perpustakaan modern untuk
                                memudahkan siswa dan admin dalam mengelola buku.
                            </p>
                        </div> */}
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="p-8 lg:p-12">
                        <h2 className="text-3xl font-semibold text-gray-800 mb-2">
                            Selamat Datang
                        </h2>
                        <p className="text-sm text-gray-500 mb-8">
                            Silakan login untuk melanjutkan ke sistem
                        </p>

                        {status && (
                            <div className="mb-4 text-sm text-green-700 bg-green-50 px-4 py-2 rounded-lg">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-5">
                            {/* Username */}
                            <div>
                                <InputLabel htmlFor="username" value="NISN" />
                                <TextInput
                                    id="username"
                                    type="text"
                                    value={data.username}
                                    className="mt-1 block w-full rounded-xl border-gray-300 focus:border-[#002A8C] focus:ring-2 focus:ring-[#002A8C]/30 transition"
                                    onChange={(e) =>
                                        setData('username', e.target.value)
                                    }
                                    disabled={processing}
                                    autoFocus
                                />
                                <InputError message={errors.username} />
                            </div>

                            {/* Password */}
                            <div>
                                <InputLabel htmlFor="password" value="Password" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    className="mt-1 block w-full rounded-xl border-gray-300 focus:border-[#002A8C] focus:ring-2 focus:ring-[#002A8C]/30 transition"
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                    disabled={processing}
                                />
                                <InputError message={errors.password} />
                            </div>

                            {/* Remember */}
                            {/* <div className="flex items-center justify-between">
                                <label className="flex items-center text-sm text-gray-600">
                                    <Checkbox
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData('remember', e.target.checked)
                                        }
                                        className="text-[#002A8C] focus:ring-[#002A8C]"
                                    />
                                    <span className="ml-2">Ingat saya</span>
                                </label>

                                <Link
                                    href={route('password.request')}
                                    className="text-sm font-medium bg-gradient-to-r from-[#002A8C] to-[#4C0182] bg-clip-text text-transparent hover:opacity-80"
                                >
                                    Lupa password?
                                </Link>
                            </div> */}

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
                                {processing ? 'Memproses...' : 'Login'}
                            </button>
                        </form>

                        <p className="text-sm text-center text-gray-600 mt-8">
                            Belum punya akun?{' '}
                            <Link
                                href={route('register')}
                                className="font-semibold bg-gradient-to-r from-[#002A8C] to-[#4C0182] bg-clip-text text-transparent hover:opacity-80"
                            >
                                Daftar sekarang
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Loading Overlay */}
                {processing && (
                    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
                        <div className="bg-white rounded-2xl p-6 text-center shadow-xl">
                            <FaSpinner className="animate-spin text-3xl mx-auto mb-3 text-[#002A8C]" />
                            <p className="text-sm text-gray-600">
                                Mengautentikasi akun...
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </GuestLayout>
    );
}

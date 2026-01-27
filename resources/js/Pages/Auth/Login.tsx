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

            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
                <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 rounded-2xl shadow-xl overflow-hidden bg-white">

                    {/* LEFT SIDE */}
                    <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-10">
                        <h1 className="text-3xl font-bold mb-4">Perpustakaan Digital</h1>
                        <p className="text-base text-blue-100 mb-8">
                            Akses ilmu pengetahuan kapan saja dan di mana saja.
                        </p>

                        <img
                            src="https://via.placeholder.com/500x300/FFFFFF/000000?text=Digital+Library"
                            alt="Ilustrasi"
                            className="rounded-xl shadow-lg"
                        />
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="p-8 lg:p-10">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                            Selamat Datang
                        </h2>
                        <p className="text-sm text-gray-500 mb-6">
                            Silakan login untuk melanjutkan
                        </p>

                        {status && (
                            <div className="mb-4 text-sm text-green-600 bg-green-50 px-4 py-2 rounded-lg">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-4">
                            {/* Username */}
                            <div>
                                <InputLabel htmlFor="username" value="NISN" />
                                <TextInput
                                    id="username"
                                    type="text"
                                    value={data.username}
                                    className="mt-1 block w-full rounded-lg transition focus:ring-2 focus:ring-blue-500"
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
                                    className="mt-1 block w-full rounded-lg transition focus:ring-2 focus:ring-blue-500"
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                    disabled={processing}
                                />
                                <InputError message={errors.password} />
                            </div>

                            {/* Remember */}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center text-sm text-gray-600">
                                    <Checkbox
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData('remember', e.target.checked)
                                        }
                                    />
                                    <span className="ml-2">Ingat saya</span>
                                </label>

                                <Link
                                    href={route('password.request')}
                                    className="text-sm text-blue-600 hover:underline"
                                >
                                    Lupa password?
                                </Link>
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium transition-all duration-200
                                    ${
                                        processing
                                            ? 'bg-blue-400 cursor-not-allowed'
                                            : 'bg-blue-600 hover:bg-blue-700 hover:shadow-md'
                                    } text-white`}
                            >
                                {processing && (
                                    <FaSpinner className="animate-spin" />
                                )}
                                {processing ? 'Memproses...' : 'Login'}
                            </button>
                        </form>

                        <p className="text-sm text-center text-gray-600 mt-6">
                            Belum punya akun?{' '}
                            <Link
                                href={route('register')}
                                className="text-blue-600 hover:underline font-medium"
                            >
                                Daftar sekarang
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Loading Overlay */}
                {processing && (
                    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity">
                        <div className="bg-white rounded-xl p-6 text-center animate-pulse">
                            <FaSpinner className="animate-spin text-blue-600 text-3xl mx-auto mb-3" />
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

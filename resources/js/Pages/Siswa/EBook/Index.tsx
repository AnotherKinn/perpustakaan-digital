import Authenticated from "@/Layouts/AuthenticatedLayout";
import { Link, router } from "@inertiajs/react";
import { useState } from "react";
import BookCardSkeleton from "@/Components/Skeleton/BookCardSkeleton";

type Book = {
    olid: string;
    title: string;
    author: string;
    cover: string | null;
};

type Props = {
    books: Book[];
    page: number;
    hasNext: boolean;
};

export default function Index({ books, page, hasNext }: Props) {
    const [loading, setLoading] = useState(false);

    return (
        <Authenticated
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Katalog E-Book
                </h2>
            }
        >
            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Header Section */}
                <div className="mb-6 flex items-center gap-3 bg-gradient-to-r from-sky-50 to-blue-50 p-5 rounded-xl shadow">
                    {/* <span className="text-2xl">📘</span> */}
                    <h1 className="text-2xl font-bold text-gray-800">
                        Katalog E-Book Perpustakaan
                    </h1>
                </div>

                {/* Grid Buku */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
                    {loading
                        ? Array.from({ length: 8 }).map((_, i) => (
                              <BookCardSkeleton key={i} />
                          ))
                        : books.map((book, i) => (
                              <div
                                  key={i}
                                  className="group bg-white rounded-2xl shadow-md overflow-hidden
                  transition-all duration-300
                  hover:-translate-y-2 hover:shadow-2xl
                  flex flex-col"
                              >
                                  {/* Cover */}
                                  <div className="relative h-64 overflow-hidden">
                                      {book.cover ? (
                                          <img
                                              src={book.cover}
                                              alt={book.title}
                                              className="w-full h-full object-cover
                              transition-transform duration-500
                              group-hover:scale-110"
                                          />
                                      ) : (
                                          <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                                              No Cover
                                          </div>
                                      )}

                                      <span className="absolute top-3 left-3 text-xs bg-sky-600 text-white px-3 py-1 rounded-full">
                                          E-Book
                                      </span>

                                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                  </div>

                                  {/* Info */}
                                  <div className="p-5 space-y-3 flex flex-col flex-1">
                                      <h3 className="font-semibold text-gray-800 line-clamp-2">
                                          {book.title}
                                      </h3>

                                      <p className="text-sm text-gray-500">
                                          {book.author}
                                      </p>

                                      <Link
                                          href={route(
                                              "siswa.e-book.read",
                                              book.olid,
                                          )}
                                          className="mt-auto block text-center py-2 rounded-lg font-medium
                          bg-[#002A8C] text-white
                          hover:bg-[#003EB3] transition"
                                      >
                                          Baca E-Book
                                      </Link>
                                  </div>
                              </div>
                          ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-between mt-10">
                    <Link
                        href={route("siswa.e-book", { page: page - 1 })}
                        preserveScroll
                        preserveState={false}
                        onStart={() => setLoading(true)}
                        onFinish={() => setLoading(false)}
                        className={`px-4 py-2 rounded ${
                            page > 1
                                ? "bg-gray-200 hover:bg-gray-300"
                                : "bg-gray-200 text-gray-400 pointer-events-none"
                        }`}
                    >
                        ⬅ Sebelumnya
                    </Link>

                    <span className="text-sm text-gray-600">
                        Halaman {page}
                    </span>

                    <Link
                        href={route("siswa.e-book", { page: page + 1 })}
                        preserveScroll
                        preserveState={false}
                        onStart={() => setLoading(true)}
                        onFinish={() => setLoading(false)}
                        className={`px-4 py-2 rounded text-white ${
                            hasNext
                                ? "bg-sky-500 hover:bg-sky-600"
                                : "bg-gray-300 pointer-events-none"
                        }`}
                    >
                        Selanjutnya ➡
                    </Link>
                </div>
            </div>
        </Authenticated>
    );
}

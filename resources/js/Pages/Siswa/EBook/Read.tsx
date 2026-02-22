type ReadProps = {
    olid: string;
};

export default function Read({ olid }: ReadProps) {
    return (
        <div className="flex items-center justify-center h-screen">
            <div className="bg-white p-6 rounded-xl shadow max-w-md text-center space-y-4">
                <h1 className="text-lg font-semibold">
                    Akses E-Book
                </h1>

                <p className="text-sm text-gray-600">
                    Buku ini dibuka melalui OpenLibrary.
                </p>

                <a
                    href={`https://openlibrary.org/works/${olid}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-lg"
                >
                    Buka di OpenLibrary
                </a>
            </div>
        </div>
    );
}


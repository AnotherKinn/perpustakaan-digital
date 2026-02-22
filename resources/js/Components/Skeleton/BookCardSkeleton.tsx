export default function BookCardSkeleton() {
    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">
            {/* Cover */}
            <div className="h-64 bg-gray-200" />

            {/* Content */}
            <div className="p-5 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />

                <div className="h-9 bg-gray-300 rounded-lg mt-4" />
            </div>
        </div>
    );
}

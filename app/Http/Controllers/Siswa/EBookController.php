<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class EbookController extends Controller
{
    public function index(Request $request)
    {
        $page = max((int) $request->get('page', 1), 1);
        $limit = 12;
        $offset = ($page - 1) * $limit;

        $response = Http::withoutVerifying()->get(
            'https://openlibrary.org/search.json',
            [
                'q' => 'education',
                'limit' => $limit,
                'offset' => $offset,
            ]
        );


        $docs = collect($response->json('docs', []));

        $books = $docs
    ->map(function ($b) {
        if (!isset($b['key'])) {
            return null;
        }

        // key = "/works/OL468488W"
        $workId = str_replace('/works/', '', $b['key']);

        return [
            'title'  => $b['title'] ?? '-',
            'author' => $b['author_name'][0] ?? '-',
            'olid'   => $workId,
            'cover'  => isset($b['cover_i'])
                ? "https://covers.openlibrary.org/b/id/{$b['cover_i']}-M.jpg"
                : null,
        ];
    })
    ->filter()
    ->values();



        $total = $response->json('numFound', 0);

        return Inertia::render('Siswa/EBook/Index', [
            'books' => $books,
            'page' => $page,
            'hasNext' => ($offset + $limit) < $total,
        ]);
    }


    public function read(string $olid)
    {
        return Inertia::render('Siswa/EBook/Read', [
            'olid' => $olid,
        ]);
    }
}

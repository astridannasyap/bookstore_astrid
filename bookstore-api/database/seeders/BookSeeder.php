<?php

namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Book::create([
            'title' => 'The Great Gatsby',
            'description' => 'Buku karya F. Scott Fitzgerald yang mengisahkan tentang kehidupan glamor dan tragis di era Jazz Age.',
            'price' => 50000.00,
            'stock' => 100,
            'cover_photo' => 'TGG.jpg',
            'genre_id' => 1,
            'author_id' => 1,
        ]);

        Book::create([
            'title' => 'Sapiens: A Brief History of Humankind',
            'description' => 'Buku karya Yuval Noah Harari yang menjelaskan sejarah umat manusia.',
            'price' => 150000.00,
            'stock' => 50,
            'cover_photo' => 'Sapiens.jpg',
            'genre_id' => 2,
            'author_id' => 2,
        ]);

        Book::create([
            'title' => 'Atomic Habits',
            'description' => 'Buku karya James Clear yang membahas tentang bagaimana membentuk kebiasaan baik dan menghilangkan kebiasaan buruk untuk mencapai kesuksesan dalam hidup.',
            'price' => 75000.00,
            'stock' => 75,
            'cover_photo' => 'atomic.jpg',
            'genre_id' => 3,
            'author_id' => 3,
        ]);

        Book::create([
            'title' => 'The History of the Ancient World',
            'description' => 'Buku karya Susan Wise Bauer yang mengisahkan sejarah dunia kuno dari zaman prasejarah hingga runtuhnya Kekaisaran Romawi.',
            'price' => 120000.00,
            'stock' => 30,
            'cover_photo' => 'History.jpg',
            'genre_id' => 4,
            'author_id' => 4,
        ]);

        Book::create([
            'title' => 'The Diary of a Young Girl',
            'description' => 'Buku karya Anne Frank yang berisi catatan harian selama ia bersembunyi dari Nazi. ',
            'price' => 100000.00,
            'stock' => 60,
            'cover_photo' => 'the_diary.jpg',
            'genre_id' => 2,
            'author_id' => 5,
        ]);

        Book::create([
            'title' => 'Teruslah Bodoh Jangan Pintar',
            'description' => 'Buku Karya Tere Liye yang mengisahkan tentang perjalanan hidup seorang anak muda yang penuh dengan petualangan dan pembelajaran.',
            'price' => 100000.00,
            'stock' => 60,
            'cover_photo' => 'teruslah_bodoh.jpg',
            'genre_id' => 5,
            'author_id' => 5,
        ]);

        Book::create([
            'title' => 'Seporsi Mie Ayam Sebelum Mati',
            'description' => 'Buku karya Brian Khrisna yang mengisahkan tentang perjalanan hidup',
            'price' => 100000.00,
            'stock' => 60,
            'cover_photo' => 'seporsi.jpg',
            'genre_id' => 5,
            'author_id' => 5,
        ]);

        Book::create([
            'title' => 'How to Respect my self',
            'description' => 'Buku Karya Yoon Hong Gyun yang membahas bagaiamana cara menghargai diri sendiri dan meningkatkan kepercayaan diri.',
            'price' => 100.00,
            'stock' => 60,
            'cover_photo' => 'how.jpg',
            'genre_id' => 3,
            'author_id' => 5,
        ]);

    }
}

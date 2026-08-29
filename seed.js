// Optional seed: run `npm run seed` to populate sample genres and movies.
require('dotenv').config();
const connectDB = require('./config/database');
const Movie = require('./models/Movie');
const Genre = require('./models/Genre');
const slugify = require('./utils/slug');

const GENRES = ['Action', 'Comedy', 'Thriller', 'Drama', 'Web Series', 'Sci-Fi', 'Romance'];

const SAMPLE = [
  {
    title: 'Neon Horizon',
    description: 'A rogue pilot uncovers a conspiracy that spans the last free city on Earth.',
    releaseYear: 2024,
    releaseDate: '2024-06-14',
    runtime: 128,
    genres: ['Action', 'Sci-Fi'],
    rating: 8.4,
    cast: ['Ava Reyes', 'Liam Cho'],
    director: 'Mara Voss',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    watchUrl: 'https://www.netflix.com/',
    popularity: 95
  },
  {
    title: 'The Quiet Laugh',
    description: 'A small-town comedian gets one shot at the big stage.',
    releaseYear: 2023,
    releaseDate: '2023-11-02',
    runtime: 102,
    genres: ['Comedy'],
    rating: 7.1,
    cast: ['Ben Ortiz'],
    director: 'Sofia Klein',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    watchUrl: 'https://www.primevideo.com/',
    popularity: 70
  },
  {
    title: 'Midnight Echo',
    description: 'A detective returns to a case everyone insists is closed.',
    releaseYear: 2025,
    releaseDate: '2025-02-20',
    runtime: 116,
    genres: ['Thriller', 'Drama'],
    rating: 8.0,
    cast: ['Noa Pierce', 'Eli Brandt'],
    director: 'K. Adeyemi',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    watchUrl: 'https://www.disneyplus.com/',
    popularity: 82
  },
  {
    title: 'Paper Hearts',
    description: 'Two strangers share a notebook across a train ride that changes everything.',
    releaseYear: 2022,
    releaseDate: '2022-08-09',
    runtime: 98,
    genres: ['Romance', 'Drama'],
    rating: 7.6,
    cast: ['Mira Lin'],
    director: 'Tom Okafor',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    watchUrl: 'https://www.appletv.com/',
    popularity: 60
  },
  {
    title: 'Signal Lost',
    description: 'A survival series following a crew stranded beyond communication.',
    releaseYear: 2024,
    releaseDate: '2024-09-30',
    runtime: 45,
    genres: ['Web Series', 'Thriller'],
    rating: 8.8,
    cast: ['Ravi Anand', 'Cole Frost'],
    director: 'Dana Wu',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    watchUrl: 'https://www.netflix.com/',
    popularity: 99
  }
];

async function seed() {
  await connectDB();
  const mongoose = require('mongoose');
  await Genre.deleteMany({});
  for (const g of GENRES) {
    await Genre.create({ name: g, slug: g.toLowerCase().replace(/[^a-z0-9]+/g, '-') });
  }
  await Movie.deleteMany({});
  for (const m of SAMPLE) {
    m.slug = await (async function () {
      let s = slugify(m.title);
      let i = 1;
      while (await Movie.exists({ slug: s })) s = `${slugify(m.title)}-${i++}`;
      return s;
    })();
    m.poster = '/images/placeholder.svg';
    m.backdrop = '/images/hero.svg';
    m.status = 'published';
    await Movie.create(m);
  }
  console.log('Seed complete: %d genres, %d movies', GENRES.length, SAMPLE.length);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});

import Image from 'next/image';
import Link from 'next/link';
export default function Card({movie}) {
  return (
       <div
        key={movie.id}
        className='col_3 bg-white rounded-lg text-black overflow-hidden flex flex-col'
      >
        <div className='flex justify-center'>
        <Image
          src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
          width={500}
          height={200}
          alt={movie.title}
          className='rounded-t-lg'
        />
        </div>
        <div className='flex flex-col flex-grow justify-between'>
        <h2 className='text-center font-bold mb-4 mt-4'>{movie.title}</h2>

        <p className='mb-4 text-center font-semibold'>Puntuación: {movie.vote_average}</p>
        <Link href={`/movie/${movie.id}`}
        className='bg-green-800 p-4 text-center hover:bg-green-400'>Ver detalle</Link>
        </div>
      </div>
  )
}

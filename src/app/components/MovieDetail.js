"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";

export default function MovieDetail({ id }) {
  const [movieDetail, setMovieDetail] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const API_URL = `https://api.themoviedb.org/3/movie/${id}?api_key=eb7e3fd7272143562cec959061b5eb32`;

  useEffect(() => {
    const fetchMovieDetail = async () => {
      // 1B. Completar esta función
      setLoading(true);
      try {
        setLoading(false);
        const response = await axios.get(`${API_URL}`);
        setMovieDetail(response.data);
      } catch (error) {
        console.log("Hay error", error);
      }
    };
    fetchMovieDetail();
  }, []);
  return (
    <>
      {loading && <p>Loading...</p>}
      {!loading && (
        <div className="grid">
          <div className="col_6  flex justify-center p-10">
            <div className="relative w-[500px] h-[500px]">
              <Image
                src={`https://image.tmdb.org/t/p/original${movieDetail.poster_path}`}
                fill={true}
                alt={movieDetail.title}
              />
            </div>
          </div>
          <div className="col_6 flex flex-col justify-center p-10">
            {movieDetail.title && (
              <h1 className="text-4xl font-bold mb-8">{movieDetail.title}</h1>
            )}
            {movieDetail.overview && (
              <p className="mb-10">{movieDetail.overview}</p>
            )}
            <p className="mb-4">Duración: {movieDetail.runtime} minutos</p>
            <p className="mb-4">Productoras:</p>
            {/* 3 Listado de generos */}
            <ul className=" mb-10 flex flex-wrap gap-2">
              {movieDetail.genres &&
                movieDetail.genres.map((genre) => (
                  <li
                    key={genre.id}
                    className="bg-slate-800 text-white px-4 py-2 rounded-full text-sm"
                  >
                    {genre.name}
                  </li>
                ))}
            </ul>

            <div className="flex gap-5">
              <Link
                className="bg-white rounded-xl p-2 w-[150px] text-black text-center hover:bg-opacity-50"
                href="/"
              >
                Back
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

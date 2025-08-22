"use client";
import { useState } from "react";
import Image from "next/image";

export default function page() {
  const [showImage, setShowImage] = useState(false);

  const verImagen = () => setShowImage(true);

  const peliculas = [
    { name: "Harry Potter", veces: 58 },
    { name: "Homo Argentum", veces: 1 },
    { name: "Cinema Paradiso", veces: 1 },
    { name: "1985", veces: 3 },
    { name: "Casablanca", veces: 1 },
    { name: "100% Lucha: La película", veces: 10 },
    { name: "Crepúsculo", veces: 0 },
    { name: "Metegol", veces: 10 },
    { name: "Scary Movie 2", veces: 4 },
  ];

  return (
    <div className="max-w-[1200px] my-8 mx-auto pt-11 bg-[#98FB98] rounded-lg pb-4">
      <h1 className="text-[#1e1e1e] font-bold text-center text-6xl">
        Nicolás Cortese
      </h1>
        <div class="image_container col_6 flex justify-center mb-6 mt-4">
          {!showImage ? (
            <button
              onClick={verImagen}
              className="bg-slate-100 text-[#1e1e1e] shadow-xl rounded-lg px-4 py-2 hover:bg-stone-900 hover:text-white transition"
            >
              Ver imagen
            </button>
          ) : (
            <Image src={"/assets/momopelado.jpg"} width={500} height={300} className="rounded-lg shadow-xl"/>
          )}
        </div>
        <div class="content_container col_6 text-xl mb-6 px-4 sm:px-10 text-justify text-[#1e1e1e] font-semibold">
          <p>Tengo 21 años, me gusta diseñar, programar (en un futuro) también. No sé qué mas decir, vivo con sueño, ansioso y con ganas de tomar mate todo el día. Puse esta foto porque siempre que la veo me saca una sonrisa. Abrazo grandee!</p>
          <a href="https://www.linkedin.com/in/nicolascortese/" 
          target="_blank"
          className="underline hover:text-blue-700 flex justify-center">
            LinkedIn
          </a>
          <ul>
            {peliculas.filter(movie => movie.veces > 3).map((movie, index) => (
            <li key={index}
            className="list-disc mx-5">
              {movie.name} la vi {movie.veces} veces
            </li>
            ))}
          </ul>
        </div>
      </div>
  );
}

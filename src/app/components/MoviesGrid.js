import Card from "@/app/components/Card";

export default function MoviesGrid({ movies, loading }) {
  return (
    <div className="grid">
      {movies.map((movie) => (
        <Card key={movie} movie={movie} />
      ))}
    </div>
  );
}

export default function BookCard({ title, author, year, description }) {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p>Author: {author}</p>
      <p>Year: {year}</p>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "null");

  const [book, setBook] = useState(null);

  // Comments
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  /* ================= LOAD BOOK ================= */
  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then(res => res.json())
      .then(data => {
        const found = data.find(b => b._id === id);
        setBook(found);
      });
  }, [id]);

  /* ================= LOAD COMMENTS ================= */
  useEffect(() => {
    fetch(`http://localhost:5000/api/comments/${id}`)
      .then(res => res.json())
      .then(data => setComments(data))
      .catch(console.error);
  }, [id]);

  if (!book) {
    return <div className="text-center mt-20 text-2xl">Loading...</div>;
  }

  /* ================= ADD COMMENT ================= */
  const addComment = async () => {
    if (!loggedUser) return alert("Login to comment");
    if (!newComment.trim()) return alert("Write something");

    try {
      const res = await fetch("http://localhost:5000/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookId: book._id,
          userId: loggedUser._id,
          comment: newComment,
        }),
      });

      const data = await res.json();
      if (!res.ok) return alert(data.message || "Comment failed");

      setComments(prev => [...prev, data]);
      setNewComment("");
    } catch {
      alert("Server error");
    }
  };

  /* ================= DELETE COMMENT ================= */
  const deleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/comments/${commentId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: loggedUser._id }),
      });

      if (!res.ok) return alert("Delete failed");

      setComments(prev => prev.filter(c => c._id !== commentId));
    } catch {
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-300">
      <Navbar />

      {/* ✅ BACK BUTTON (ADDED – SAFE) */}
      <div className="max-w-6xl mx-auto px-10 mt-6">
        <button
          onClick={() => navigate("/booklist")}
          className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700"
        >
          ← Back to Books
        </button>
      </div>

      <div className="max-w-6xl mx-auto p-10 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* IMAGE */}
        <img
          src={`http://localhost:5000${book.image}`}
          alt={book.title}
          className="w-full rounded-xl shadow-2xl aspect-[2/3] object-cover"
        />

        {/* DETAILS */}
        <div className="space-y-5">
          <h1 className="text-5xl font-extrabold text-black">{book.title}</h1>
          <p className="text-xl text-gray-700">
            by <span className="font-semibold">{book.author}</span>
          </p>
          <p className="text-lg"><strong>Genre:</strong> {book.genre}</p>
          <p className="text-lg"><strong>Year:</strong> {book.year}</p>
          <p className="text-gray-800 text-lg leading-relaxed">{book.description}</p>
          <p className="text-3xl text-black font-bold">₹{book.price} / 6 months</p>
          <p className="mt-1"><b>ISBN:</b> {book.isbn}</p>

          {/* ================= COMMENTS ================= */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Comments</h2>

            {/* ADD COMMENT */}
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Write a comment..."
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                className="flex-1 p-2 border rounded"
              />
              <button
                onClick={addComment}
                className="bg-purple-600 text-white px-4 rounded"
              >
                POST
              </button>
            </div>

            {/* COMMENT LIST */}
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {comments.map(c => (
                <div
                  key={c._id}
                  className="bg-white p-2 rounded shadow flex justify-between items-start"
                >
                  <div>
                    <p className="font-semibold text-cyan-600">
                      {c.userId?.name || "User"}
                    </p>
                    <p>{c.text || c.comment}</p>
                  </div>
                  {(loggedUser &&
                    (c.userId === loggedUser._id ||
                      c.userId?._id === loggedUser._id)) && (
                    <button
                      onClick={() => deleteComment(c._id)}
                      className="text-red-600 font-bold ml-2"
                    >
                      🗑
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          {/* ================= END COMMENTS ================= */}
        </div>
      </div>
    </div>
  );
}

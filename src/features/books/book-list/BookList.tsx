import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {  type Book, fetchBooks, getCoverUrl } from "../../../services/bookService";

function BookList() {
    const [bookList, setBookList] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchBooks()
            .then((books) => setBookList(books))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Chargement...</p>;

    return (
        <main>
            <h1>Œuvres de Stephen King</h1>
            <ul className="BookList">
                {bookList.map((book) => (
                    <li
                        key={book.key}
                        onClick={() => {
                            const workId = book.key.split("/").pop();
                            navigate(`/book/${workId}`);
                        }}
                        style={{ cursor: "pointer" }}
                    >
                        <img
                            src={book.covers?.[0]
                                ? getCoverUrl(book.covers[0], "S")
                                : "https://placehold.co/100x160?text=No+cover"}
                            alt={`Couverture de ${book.title}`}
                        />
                        <span>{book.title}</span>
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default BookList;
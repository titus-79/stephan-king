import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import BookCard from "../book-list/BookCard";
import { type BookDetail as BookDetailType, fetchBookDetail } from "../../../services/bookService";

function BookDetail() {
    const { workId } = useParams<{ workId: string }>();
    const [book, setBook] = useState<BookDetailType | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!workId) return;
        fetchBookDetail(workId)
            .then((data) => setBook(data))
            .finally(() => setLoading(false));
    }, [workId]);

    if (loading) return <p>Chargement...</p>;
    if (!book) return <p>Livre introuvable.</p>;

    return (
        <main>
            <button onClick={() => navigate(-1)}>← Retour</button>
            <BookCard
                title={book.title}
                covers={book.covers}
                description={book.description}
            />
            {book.first_publish_date && (
                <p>Première publication : {book.first_publish_date}</p>
            )}
            {book.subjects && (
                <ul>
                    {book.subjects.slice(0, 5).map((subject) => (
                        <li key={subject}>{subject}</li>
                    ))}
                </ul>
            )}
        </main>
    );
}

export default BookDetail;
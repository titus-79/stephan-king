import { getCoverUrl } from "../../../services/bookService";

interface BookCardProps {
    title: string;
    covers?: number[];
    description?: string | { value: string };
}

function BookCard({ title, covers, description }: BookCardProps) {
    const descriptionText = typeof description === "object"
        ? description.value
        : description;

    const imageUrl = covers?.[0]
        ? getCoverUrl(covers[0], "M")
        : "https://placehold.co/200x320?text=No+cover";

    return (
        <article className="BookCard">
            <img src={imageUrl} alt={`Couverture de ${title}`} />
            <h3>{title}</h3>
            {descriptionText && <p>{descriptionText}</p>}
        </article>
    );
}

export default BookCard;
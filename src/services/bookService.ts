const AUTHOR_ID = "OL19981A";
const BASE_URL = "https://openlibrary.org";

export interface Book {
    key: string;
    title: string;
    description?: string | { value: string };
    covers?: number[];
}

export interface BookDetail extends Book {
    subjects?: string[];
    first_publish_date?: string;
}

export const getCoverUrl = (coverId: number, size: "S" | "M" | "L" = "M") =>
    `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;

export const fetchBooks = (): Promise<Book[]> =>
    fetch(`${BASE_URL}/authors/${AUTHOR_ID}/works.json?limit50`)
        .then((res) => res.json())
        .then((data) => data.entries);

export const fetchBookDetail = (workId: string): Promise<BookDetail> =>
    fetch(`${BASE_URL}/works/${workId}.json`)
        .then((res) => res.json());
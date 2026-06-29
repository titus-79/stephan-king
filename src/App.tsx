import { BrowserRouter, Routes, Route } from "react-router";
import BookList from "./features/books/book-list/BookList";
import BookDetail from "./features/books/book-details/BookDetail";


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<BookList />} />
                <Route path="/book/:workId" element={<BookDetail />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
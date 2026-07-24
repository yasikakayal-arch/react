import { Link } from "react-router-dom";

function RichDadPoorDad() {
    return (
        <div>

            <h1>Rich Dad Poor Dad</h1>

            <p><b>Author:</b> Robert Kiyosaki</p>

            <p><b>Genre:</b> Personal Finance</p>

            <p>
                Rich Dad Poor Dad explains the importance of financial education, investing, and building wealth.
            </p>

            <br />

            <Link to="/books">Back to Books</Link>

            <br /><br />

            <Link to="/books/the-alchemist">Previous</Link>

            {" | "}

            <Link to="/books/ikigai">Next</Link>

        </div>
    );
}

export default RichDadPoorDad;
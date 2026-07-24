import { Link } from "react-router-dom";

function Ikigai() {
    return (
        <div>

            <h1>Ikigai</h1>

            <p><b>Author:</b> Hector Garcia and Francesc Miralles</p>

            <p><b>Genre:</b> Self Help</p>

            <p>
                Ikigai explores the Japanese concept of finding purpose, happiness, and balance in everyday life.
            </p>

            <br />

            <Link to="/books">Back to Books</Link>

            <br /><br />

            <Link to="/books/rich-dad-poor-dad">Previous</Link>

            {" | "}

            <Link to="/books/deep-work">Next</Link>

        </div>
    );
}

export default Ikigai;
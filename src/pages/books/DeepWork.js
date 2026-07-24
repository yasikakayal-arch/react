import { Link } from "react-router-dom";

function DeepWork() {
    return (
        <div>

            <h1>Deep Work</h1>

            <p><b>Author:</b> Cal Newport</p>

            <p><b>Genre:</b> Productivity</p>

            <p>
                Deep Work teaches how to focus without distractions and produce high-quality work in less time.
            </p>

            <br />

            <Link to="/books">Back to Books</Link>

            <br /><br />

            <Link to="/books/ikigai">Previous</Link>

            {" | "}

            <Link to="/books/think-and-grow-rich">Next</Link>

        </div>
    );
}

export default DeepWork;
import { Link } from "react-router-dom";

function ThinkAndGrowRich() {
    return (
        <div>

            <h1>Think and Grow Rich</h1>

            <p><b>Author:</b> Napoleon Hill</p>

            <p><b>Genre:</b> Self Help</p>

            <p>
                Think and Grow Rich shares principles of success, goal setting, and achieving personal and financial growth.
            </p>

            <br />

            <Link to="/books">Back to Books</Link>

            <br /><br />

            <Link to="/books/deep-work">Previous</Link>

        </div>
    );
}

export default ThinkAndGrowRich;
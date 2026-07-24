import { Link } from "react-router-dom";

function JamesClear() {
    return (
        <div>

            <h1>James Clear</h1>

            <p><b>Famous Book:</b> Atomic Habits</p>

            <p><b>Country:</b> United States</p>

            <p>
                James Clear is a bestselling author and speaker known for his
                work on habits, productivity, and continuous self-improvement.
            </p>

            <br />

            <Link to="/authors">Back to Authors</Link>

        </div>
    );
}

export default JamesClear;
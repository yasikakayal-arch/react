import { Link } from "react-router-dom";

function CalNewport() {
    return (
        <div>

            <h1>Cal Newport</h1>

            <p><b>Famous Book:</b> Deep Work</p>

            <p><b>Country:</b> United States</p>

            <p>
                Cal Newport is a computer science professor and author who
                writes about productivity, focus, and meaningful work.
            </p>

            <br />

            <Link to="/authors">Back to Authors</Link>

        </div>
    );
}

export default CalNewport;
import { Link } from "react-router-dom";

function NapoleonHill() {
    return (
        <div>

            <h1>Napoleon Hill</h1>

            <p><b>Famous Book:</b> Think and Grow Rich</p>

            <p><b>Country:</b> United States</p>

            <p>
                Napoleon Hill was an American self-help author best known for
                his writings on success, motivation, and personal achievement.
            </p>

            <br />

            <Link to="/authors">Back to Authors</Link>

        </div>
    );
}

export default NapoleonHill;
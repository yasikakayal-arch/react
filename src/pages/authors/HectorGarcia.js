import { Link } from "react-router-dom";

function HectorGarcia() {
    return (
        <div>

            <h1>Hector Garcia</h1>

            <p><b>Famous Book:</b> Ikigai</p>

            <p><b>Country:</b> Spain</p>

            <p>
                Hector Garcia is a Spanish author living in Japan. He is known
                for writing about Japanese culture and the concept of Ikigai.
            </p>

            <br />

            <Link to="/authors">Back to Authors</Link>

        </div>
    );
}

export default HectorGarcia;
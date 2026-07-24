import { Link } from "react-router-dom";

function PauloCoelho() {
    return (
        <div>

            <h1>Paulo Coelho</h1>

            <p><b>Famous Book:</b> The Alchemist</p>

            <p><b>Country:</b> Brazil</p>

            <p>
                Paulo Coelho is a Brazilian novelist whose inspirational books
                have been translated into many languages around the world.
            </p>

            <br />

            <Link to="/authors">Back to Authors</Link>

        </div>
    );
}

export default PauloCoelho;
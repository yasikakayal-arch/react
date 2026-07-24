import { Link } from "react-router-dom";

function RobertKiyosaki() {
    return (
        <div>

            <h1>Robert Kiyosaki</h1>

            <p><b>Famous Book:</b> Rich Dad Poor Dad</p>

            <p><b>Country:</b> United States</p>

            <p>
                Robert Kiyosaki is an entrepreneur and author who teaches
                financial literacy, investing, and wealth creation.
            </p>

            <br />

            <Link to="/authors">Back to Authors</Link>

        </div>
    );
}

export default RobertKiyosaki;
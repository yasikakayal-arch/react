import { Link } from "react-router-dom";

function About() {
    return (
        <div>

            <h1>About</h1>

            <p>
                This Online Book Store allows users to browse books
                and authors using React Router DOM.
            </p>

            <Link to="/">Home</Link>

            <br /><br />

            <Link to="/books">Books</Link>

        </div>
    );
}

export default About;
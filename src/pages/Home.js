import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Online Book Store</h1>

            <p>Welcome to our Online Book Store.</p>

            <ul>
                <li><Link to="/books">Books</Link></li>
                <li><Link to="/authors">Authors</Link></li>
                <li><Link to="/about">About</Link></li>
            </ul>

        </div>
    );
}

export default Home;
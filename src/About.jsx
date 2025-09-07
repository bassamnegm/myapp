import style from './about.module.css'
function About() {
    return (
        <>
            <header>
                <h1>My Website</h1>
                <nav>
                    <a href="#">Home</a>
                    <a href="#">About</a>
                    <a href="#">Services</a>
                    <a href="#">Contact</a>
                </nav>
            </header>
            {/* Hero Section */}
            <section className="hero">
                <h2>Welcome to My Awesome Website</h2>
            </section>
            {/* Features Section */}
            <section className="features">
                <div className="feature">
                    <h3>Feature One</h3>
                    <p>This is an awesome feature of the website. It makes life easier!</p>
                </div>
                <div className="feature">
                    <h3>Feature Two</h3>
                    <p>This feature is even better! You’ll definitely love it.</p>
                </div>
                <div className="feature">
                    <h3>Feature Three</h3>
                    <p>Here’s another cool thing about this homepage. So clean!</p>
                </div>
            </section>
            {/* Footer */}
            <footer>
                <p>© 2025 My Website. All Rights Reserved.</p>
            </footer>
        </>

    )
}

export default About
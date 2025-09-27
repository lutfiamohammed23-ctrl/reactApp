import { Link, useNavigate } from "react-router-dom";
function Home() {

    const navigate = useNavigate();
    const handleExploreMoreClick = () =>{
        navigate ('/exploremore');
    }
    return(
        <div className="home-container">
            <section className="hero">
                <h1>Welcome to the IT World </h1>
                <p>
                Discover the power of technology  from Artificial Intelligence to
                Cloud Computing, IT drives the future.
                </p>
                <button className="cta-btn" onClick={handleExploreMoreClick}>Explore More</button>
            </section>

            <section className="features">
                <div className="features-header">
                    <h2>Why IT Matters?</h2>
                </div>
                
                <div className="feature-grid">
                    <div className="feature-card">
                        <h3>Innovation</h3>
                        <p>Technology fuels creativity and brings new solutions every day.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Security</h3>
                        <p>IT protects personal and business data in the digital world.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Cloud</h3>
                        <p>Access your data and apps anytime, anywhere, on any device.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
export default Home;
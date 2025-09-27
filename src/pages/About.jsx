function About() {
    return(
        <div className="about-contaner">
            <section className="intro">
                <h1>About Information Technology </h1>
                <p>Information Technology (IT) is the backbone of the modern world.  
                    It covers everything from building software and managing networks  
                    to securing data and enabling cloud-based services.</p>
            </section>

            <section className="areas">
                <div className="areas-header">
                    <h2>Key Areas of IT</h2>
                </div>
                
                <div className="areas-grid">
                    <div className="area-card">
                        <h3>Networking</h3>
                        <p>Connecting devices, systems, and people to share information.</p>
                    </div>
                    <div className="area-card">
                        <h3>Cybersecurity</h3>
                        <p>Protecting digital systems and data from threats and attacks.</p>
                    </div>
                    <div className="area-card">
                        <h3>Software Development</h3>
                        <p>Designing and creating applications to solve real-world problems.</p>
                    </div>
                    <div className="area-card">
                        <h3>Cloud Computing</h3>
                        <p>Delivering storage and computing services over the internet.</p>
                    </div>
                    <div className="area-card">
                        <h3>Data Science</h3>
                        <p>Analyzing data to uncover patterns and support decision-making.</p>
                </div>
                </div>
            </section>


            
        </div>


    );
}
export default About;

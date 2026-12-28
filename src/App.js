import { useState } from 'react';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  const projects = [
    {
      name: 'Wikipedia Search App',
      description: 'Unlock knowledge with a custom Wikipedia search app. Uses async fetch, responsive Bootstrap design, and opens articles in new tab.',
      live: 'https://vwk.ccbp.tech/',
      github: 'https://github.com/vicky848',
      tech: 'HTML, CSS, JS, REST API, Bootstrap'
    },
    {
      name: 'Chatbot',
      description: 'Interactive chatbot that responds based on user inputs. Built with HTML, CSS, Bootstrap and JavaScript DOM.',
      live: 'https://vkcchatbot.ccbp.tech/',
      github: 'https://github.com/vicky848',
      tech: 'HTML, CSS, JS, Bootstrap'
    },
    {
      name: 'Jobby App',
      description: 'React-based job portal with login, protected routes, API integration, and JWT authentication.  Use the following credentials to log in: username: rahul, password: rahul@2021',
      live: 'https://vkjv.ccbp.tech/login',
      github: 'https://github.com/vicky848',
      tech: 'React, JS, CSS, Bootstrap, REST API, JWT'
    },
    {
      name: 'Gym Fluencer',
      description: 'ReactJS fitness web app to manage plans, share workouts, and engage with community.',
      live: 'https://gym-fluencer-beryl.vercel.app/',
      github: 'https://github.com/vicky848',
      tech: 'React.js, CSS, Bootstrap'
    }, 
    {
      
      name: 'E-commerce Fullstack App',
      description: 'A fully integrated E-commerce website built with custom frontend and backend. Users can sign up and log in to access the platform.',
      live: 'https://revisit-fullstack-coral.vercel.app/login',
      github: 'https://github.com/vicky848',
      tech: 'React, Node.js, Express, MongoDB, CSS, JWT'
    }

  ];

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <header>
        <h1>Vicky Kumar Chowrasia</h1>
        <p>Full Stack Developer (MERN Stack) | Open to Work</p>

        <button onClick={toggleTheme}>{darkMode ? 'Light Mode' : 'Dark Mode'}</button>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <p>
          Hi, I'm Vicky Kumar Chowrasia, a passionate web developer skilled in HTML, CSS,
          JavaScript, Bootstrap, Python, SQL, MongoDB, Node.js, Express, and React.js. I'm open to opportunities as a
          Frontend Developer, Backend Developer, or Full Stack Developer. I enjoy building clean, responsive
          user interfaces as well as robust backend systems, and I’m always eager to learn and grow in a
          dynamic team environment.
        </p>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p><strong>Tech Used:</strong> {project.tech}</p>
            <a href={project.live} target="_blank" rel="noreferrer">Live Demo</a> |
           
          </div>
        ))}
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Email: <a href="mailto:vickychowrasia35@gmail.com">vickychowrasia35@gmail.com</a></p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/vicky-kumar-chowrasia-8b1539215/" target="_blank" rel="noreferrer">Vicky Kumar Chowrasia</a></p>
        <p>GitHub: <a href="https://github.com/vicky848" target="_blank" rel="noreferrer">vicky848</a></p>
        <p>Mobile: 8252699990</p>
      </section>

      <footer>
        <p>&copy; 2025 Vicky Kumar Chowrasia. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

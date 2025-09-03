import React, { useState, useEffect } from 'react';
import './Home.css'; // Import the separated CSS file
import { Link } from "react-router-dom";

// Import external data (keeping the import structure from old Home)
import { workTimelineData, studyTimelineData, moreInfo, techSkills, LanguagesIntrests } from '../medaData/MetaData';
import Header from '../compo/Header';
import Footer from '../compo/Footer';
import Card from '../compo/Card';
import Timeline from '../compo/TimeLine';
import NavigateHeader from '../compo/NavigateHeader';
import CircularSpredCard from '../compo/CircularSpredCard';

// Summary text (keeping same structure)
const summaryText = (
  <p>
    <strong>Software Developer</strong> with expertise in <strong>React.js & React Native</strong>,
    dedicated to building user-friendly web & mobile applications.
    Experienced in <strong>JavaScript (ES6+), HTML, CSS3</strong> & modern frontend technologies.
    Skilled in writing clean, maintainable code & optimizing performance.
    <br /><br />
    With <strong>5.5+ years</strong> of experience, I have a proven track record of delivering
    high-quality, responsive, & scalable solutions.
  </p>
);

// Animated Tech Icons (keeping new UI component)
const TechIcon = ({ symbol, name, index }) => (
  <div className="tech-icon" title={name} style={{ animationDelay: `${index * 0.1}s` }}>
    <span>{symbol}</span>
  </div>
);




// Timeline Component with staggered animations (keeping new UI component)
// const Timeline = ({ title, data }) => (
//   <div className="timeline">
//     <h3 className="timeline-title">{title}</h3>
//     <div className="timeline-items">
//       {data.map((item, index) => (
//         <div key={index} className="timeline-item" style={{ animationDelay: `${index * 0.3}s` }}>
//           <div className="timeline-marker"></div>
//           <div className="timeline-content">
//             <span className="timeline-year">{item.year}</span>
//             <h4>{item.title}</h4>
//             <p>{item.company}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   </div>
// );

// Floating particles component (keeping new UI component)
const FloatingParticles = () => (
  <div className="particles">
    {Array.from({ length: 50 }).map((_, i) => (
      <div key={i} className="particle" style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 20}s`,
        animationDuration: `${15 + Math.random() * 10}s`
      }}></div>
    ))}
  </div>
);

function Home() {
  const [cardSummary] = useState(summaryText);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="app">
      <FloatingParticles />
      {/* BLOG & Contat mE need to work  || commented in HEader*/} 
      <Header />
      {/* <NavigateHeader /> */}

      <main className="main-container">
        <section className={`hero-section ${isVisible ? 'visible' : ''}`}>
          <h1 className="hero-title typing-animation">
            Hi, I am Amit Kumar Araya....
          </h1>

          <div className="main-buttons">
            {/* <Link to="/web-dev"> */}
              <button>Web Dev</button>
            {/* </Link> */}
            {/* <Link to="/mobile-dev"> */}
              <button>Mobile Dev</button>
            {/* </Link> */}
          </div>
          <CircularSpredCard />
          {/* <div className="tech-icons">
            <TechIcon symbol="🎨" name="Figma" index={0} />
            <TechIcon symbol="🐙" name="GitHub" index={1} />
            <TechIcon symbol="📦" name="NPM" index={2} />
            <TechIcon symbol="🌐" name="HTML5" index={3} />
            <TechIcon symbol="🎨" name="CSS3" index={4} />
            <TechIcon symbol="⚡" name="JavaScript" index={5} />
            <TechIcon symbol="🔷" name="TypeScript" index={6} />
            <TechIcon symbol="⚛️" name="React" index={7} />
            <TechIcon symbol="🔧" name="Babel" index={8} />
            <TechIcon symbol="✅" name="ESLint" index={9} />
            <TechIcon symbol="📱" name="React Native" index={10} />
            <TechIcon symbol="🍃" name="MongoDB" index={11} />
          </div> */}

        </section>
        <Card cardSummary={cardSummary} index={0} />

        <section className="timeline-section">
          <h2>Timeline</h2>
          <div className="timelines-container">
            {/* <Timeline  data={workTimelineData.items} /> */}
            {/* <Timeline
  title={workTimelineData.timelineName}
  data={workTimelineData.items}   // ✅ only the array
  type="work"
/> */}
<Timeline type="work" timelineData={workTimelineData} />

            <Timeline type="study" timelineData={studyTimelineData} />
          </div>
        </section>



        <Card
          cardSectionName="More Info..."
          cardSummary={
            <ul className="custom-info-list">
              {moreInfo.map((item, index) => (
                <li key={index}>{item.content}</li>
              ))}
            </ul>
          }
          index={1}
        />
        <section className="cards-container">
          {/* <Card cardSummary={cardSummary} index={0} /> */}
        </section>



        <Card
          cardSectionName="Language | Interests | Others"
          cardSummary={LanguagesIntrests.map((item, index) => (
            <p key={index}>{item.content}</p>
          ))}
          index={3}
        />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
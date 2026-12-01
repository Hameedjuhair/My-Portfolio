import { useEffect, useRef, useState } from 'react';

const skills = [
  { name: 'HTML/CSS', level: 90 },
  { name: 'JavaScript', level: 80 },
  { name: 'Python', level: 70 },
  { name: 'Java', level: 85 },
  { name: 'AWS', level: 85 },
];

const About = () => {
  const skillCardsRef = useRef([]);
  const [animatedSkills, setAnimatedSkills] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.dataset.skillId;
          setAnimatedSkills(prev => new Set([...prev, id]));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    skillCardsRef.current.forEach(card => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <p className="about-text">
            Hello! I'm Hameed Juhair, a dedicated college student with a strong interest in software development and cloud engineering. I have hands-on experience with AWS, Java, and web development. My goal is to apply my skills in solving real-world problems, building scalable applications, and optimizing cloud infrastructure. I am constantly learning and eager to contribute to innovative projects that push the boundaries of technology.
          </p>
          <p className="about-text">
            I have worked on projects that integrate Embedded IoT (EIOT), automation, and cloud solutions to enhance efficiency and user experience. My recent work includes leading the development of an Automated Bus Scheduling and Route Management System, where I implemented smart routing and scheduling algorithms.
          </p>
        </div>

        <h3 className="skills-title">Skills</h3>
        <div className="skills-grid" ref={skillCardsRef}>
          {skills.map((skill, index) => (
            <div 
              key={skill.name} 
              className="skill-card" 
              ref={(el) => { skillCardsRef.current[index] = el; }}
              data-skill-id={skill.name}
            >
              <div className="skill-header">
                <span>{skill.name}</span>
                <span className="skill-level">{skill.level}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress" 
                  style={{ width: animatedSkills.has(skill.name) ? `${skill.level}%` : '0' }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
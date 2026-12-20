import skills from "../../data/skills.json";

export default function MySkills() {
  return (
    <section className="skills--section" id="mySkills">
      <div className="skills--container">
        <h2 className="skills--section--heading">Expertise</h2>
      </div>
      <div className="skills--section--container">
        {skills?.skills?.map((item, index) => (
          <div key={index} className="skills--section--card">
            <div className="skills--section--img">
              <img loading="lazy" alt={item.alt} src={item.src} width={250} height={250}/>
            </div>
            <div className="skills--section--card--content">
              <h3 className="skills--section--title">{item.title}</h3>
              <p className="skills--section--description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

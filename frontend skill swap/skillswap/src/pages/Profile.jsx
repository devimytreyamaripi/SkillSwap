import { useState } from "react";
import {
  UserRound,
  Pencil,
  Plus,
  X,
  Check,
  GraduationCap,
} from "lucide-react";

function Profile() {
  const [teachSkills, setTeachSkills] = useState([
    "Python",
    "Web Development",
    "HTML & CSS",
  ]);

  const [learnSkills, setLearnSkills] = useState([
    "UI/UX Design",
    "Machine Learning",
    "Video Editing",
  ]);

  const [newTeachSkill, setNewTeachSkill] = useState("");
  const [newLearnSkill, setNewLearnSkill] = useState("");

  const addTeachSkill = () => {
    const skill = newTeachSkill.trim();

    if (skill && !teachSkills.includes(skill)) {
      setTeachSkills([...teachSkills, skill]);
      setNewTeachSkill("");
    }
  };

  const addLearnSkill = () => {
    const skill = newLearnSkill.trim();

    if (skill && !learnSkills.includes(skill)) {
      setLearnSkills([...learnSkills, skill]);
      setNewLearnSkill("");
    }
  };

  const removeTeachSkill = (skill) => {
    setTeachSkills(
      teachSkills.filter((item) => item !== skill)
    );
  };

  const removeLearnSkill = (skill) => {
    setLearnSkills(
      learnSkills.filter((item) => item !== skill)
    );
  };

  return (
    <main className="page-content">

      {/* Header */}
      <div className="page-title">
        <p className="hero-label">MY PROFILE</p>

        <h1>Your Skill Profile</h1>

        <p>
          Tell other students what you can teach
          and what you want to learn.
        </p>
      </div>


      {/* Profile Card */}
      <section className="profile-card">

        <div className="profile-main">

          <img
            className="profile-avatar"
            src="https://i.pravatar.cc/180?img=49"
            alt="Moukthika"
          />

          <div className="profile-info">

            <h2>Moukthika</h2>

            <p className="profile-department">
              <GraduationCap size={18} />
              Computer Science Engineering
            </p>

            <p className="profile-bio">
              Passionate student who loves learning new
              technologies and sharing knowledge with others.
            </p>

          </div>

          <button className="edit-profile-button">
            <Pencil size={17} />
            Edit Profile
          </button>

        </div>

      </section>


      {/* Skills */}
      <div className="skills-profile-grid">

        {/* Skills I Teach */}
        <section className="skills-panel">

          <div className="panel-heading">

            <div>
              <span className="panel-label">
                I CAN TEACH
              </span>

              <h2>Skills I Teach</h2>
            </div>

            <span className="skill-count">
              {teachSkills.length}
            </span>

          </div>


          <div className="profile-skills">

            {teachSkills.map((skill) => (

              <div
                className="profile-skill teach-skill"
                key={skill}
              >

                <span>
                  {skill}
                </span>

                <button
                  onClick={() => removeTeachSkill(skill)}
                  aria-label={`Remove ${skill}`}
                >
                  <X size={15} />
                </button>

              </div>

            ))}

          </div>


          <div className="add-skill">

            <input
              type="text"
              placeholder="Add a skill you can teach..."
              value={newTeachSkill}
              onChange={(e) =>
                setNewTeachSkill(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTeachSkill();
                }
              }}
            />

            <button onClick={addTeachSkill}>
              <Plus size={18} />
            </button>

          </div>

        </section>


        {/* Skills I Want */}
        <section className="skills-panel">

          <div className="panel-heading">

            <div>
              <span className="panel-label">
                I WANT TO LEARN
              </span>

              <h2>Skills I Want to Learn</h2>
            </div>

            <span className="skill-count">
              {learnSkills.length}
            </span>

          </div>


          <div className="profile-skills">

            {learnSkills.map((skill) => (

              <div
                className="profile-skill learn-skill"
                key={skill}
              >

                <span>
                  {skill}
                </span>

                <button
                  onClick={() => removeLearnSkill(skill)}
                  aria-label={`Remove ${skill}`}
                >
                  <X size={15} />
                </button>

              </div>

            ))}

          </div>


          <div className="add-skill">

            <input
              type="text"
              placeholder="Add a skill you want to learn..."
              value={newLearnSkill}
              onChange={(e) =>
                setNewLearnSkill(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addLearnSkill();
                }
              }}
            />

            <button onClick={addLearnSkill}>
              <Plus size={18} />
            </button>

          </div>

        </section>

      </div>


      {/* Profile Tips */}
      <section className="profile-tips">

        <div className="tip-icon">
          💡
        </div>

        <div>
          <h3>Tip for better matches</h3>

          <p>
            Add at least 3 skills you can teach and 3 skills
            you want to learn to get better recommendations.
          </p>
        </div>

      </section>

    </main>
  );
}

export default Profile;
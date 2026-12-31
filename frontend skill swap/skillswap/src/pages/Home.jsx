import {
  ArrowRight,
  Send,
  Sparkles,
  Check,
  X,
} from "lucide-react";

function Home({ students, onRequest, setActivePage }) {
  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero-section">

        <div className="hero-content">

          <p className="hero-label">
            SKILL EXCHANGE PLATFORM
          </p>

          <h1>
            Skills Today,
            <br />
            <span>Stronger Tomorrow</span>
          </h1>

          <p className="hero-description">
            A platform for college students to teach, learn,
            and grow together through skill exchange.
          </p>

          <button
            className="primary-button"
            onClick={() => setActivePage("Find Matches")}
          >
            Find Your Match
            <ArrowRight size={20} />
          </button>

        </div>

        <div className="hero-illustration">

          <div className="skill-bubble bubble-one">
            Learn
          </div>

          <div className="skill-bubble bubble-two">
            Share
          </div>

          <div className="skill-bubble bubble-three">
            Grow
          </div>

          <div className="students-illustration">
            👨🏻‍💻 👩🏻‍🎓 👨🏻‍💻
          </div>

          <div className="hero-note">
            Same Campus
            <br />
            New Possibilities
          </div>

        </div>

      </section>


      {/* Recommended Matches */}
      <section className="section-block">

        <div className="section-heading">

          <div>
            <h2>Recommended Matches</h2>

            <p>
              Students who match your learning and teaching interests
            </p>
          </div>

          <button
            className="view-all"
            onClick={() => setActivePage("Find Matches")}
          >
            View All
            <ArrowRight size={17} />
          </button>

        </div>


        <div className="student-grid">

          {students.slice(0, 4).map((student) => (

            <div
              className="student-card"
              key={student.id}
            >

              <div className="student-header">

                <img
                  src={student.avatar}
                  alt={student.name}
                />

                <div>
                  <h3>{student.name}</h3>
                  <p>{student.department}</p>
                </div>

              </div>


              <div className="skill-group">

                <span className="skill-label teach-label">
                  Teaches
                </span>

                <div className="skills">

                  {student.teach.map((skill) => (
                    <span
                      className="skill-tag"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>


              <div className="skill-group">

                <span className="skill-label learn-label">
                  Wants to Learn
                </span>

                <div className="skills">

                  {student.learn.map((skill) => (
                    <span
                      className="skill-tag"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>


              <button
                className="request-button"
                onClick={() => onRequest(student)}
              >
                <Send size={16} />
                Send Request
              </button>

            </div>

          ))}

        </div>

      </section>


      {/* Bottom Dashboard */}
      <section className="dashboard-row">

        {/* Requests */}
        <div className="dashboard-card">

          <div className="card-heading">

            <div>
              <h2>Recent Requests</h2>
            </div>

            <button
              onClick={() => setActivePage("Requests")}
            >
              View All →
            </button>

          </div>


          <div className="request-item">

            <div className="mini-user">

              <img
                src="https://i.pravatar.cc/80?img=44"
                alt="Ishita"
              />

              <div>
                <strong>Ishita Verma</strong>
                <p>wants to learn Python from you</p>
                <small>2 hours ago</small>
              </div>

            </div>

            <div className="request-actions">

              <button className="accept">
                <Check size={15} />
                Accept
              </button>

              <button className="decline">
                <X size={15} />
                Decline
              </button>

            </div>

          </div>


          <div className="request-item">

            <div className="mini-user">

              <img
                src="https://i.pravatar.cc/80?img=13"
                alt="Arjun"
              />

              <div>
                <strong>Arjun Rao</strong>
                <p>wants to learn Sketching from you</p>
                <small>1 day ago</small>
              </div>

            </div>

            <div className="request-actions">

              <button className="accept">
                <Check size={15} />
                Accept
              </button>

              <button className="decline">
                <X size={15} />
                Decline
              </button>

            </div>

          </div>

        </div>


        {/* Messages */}
        <div className="dashboard-card">

          <div className="card-heading">

            <h2>Messages</h2>

            <button
              onClick={() => setActivePage("Messages")}
            >
              View All →
            </button>

          </div>


          <div className="message-item">

            <img
              src="https://i.pravatar.cc/80?img=12"
              alt="Rohan"
            />

            <div>
              <strong>Rohan Mehta</strong>
              <p>
                Hey! I'd love to learn ML from you...
              </p>
            </div>

            <small>10:30 AM</small>

          </div>


          <div className="message-item">

            <img
              src="https://i.pravatar.cc/80?img=47"
              alt="Aditi"
            />

            <div>
              <strong>Aditi Sharma</strong>
              <p>
                That sounds great! Let's schedule...
              </p>
            </div>

            <small>Yesterday</small>

          </div>


          <div className="message-item">

            <img
              src="https://i.pravatar.cc/80?img=11"
              alt="Karthik"
            />

            <div>
              <strong>Karthik V</strong>
              <p>
                Sure, we can swap skills next week!
              </p>
            </div>

            <small>Mon</small>

          </div>

        </div>

      </section>


      {/* Recommendation Banner */}
      <section className="recommendation-banner">

        <div>

          <div className="recommendation-icon">
            <Sparkles size={24} />
          </div>

          <h2>
            Find Your Perfect Skill Match
          </h2>

          <p>
            Get personalized recommendations
            based on your interests.
          </p>

        </div>

        <button
          onClick={() => setActivePage("Find Matches")}
        >
          <Sparkles size={17} />
          Get Recommendations
        </button>

      </section>

    </main>
  );
}

export default Home;
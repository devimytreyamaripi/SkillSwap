import { useMemo } from "react";
import { Search, Send, Star } from "lucide-react";

function Matches({ students, search, onRequest }) {
  const filteredStudents = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) {
      return students;
    }

    return students.filter((student) => {
      const allSkills = [
        ...student.teach,
        ...student.learn,
        student.name,
        student.department,
      ]
        .join(" ")
        .toLowerCase();

      return allSkills.includes(query);
    });
  }, [students, search]);

  return (
    <main className="page-content">

      {/* Page Header */}
      <div className="page-title">
        <p className="hero-label">SKILL MATCHING</p>

        <h1>Find Your Perfect Match</h1>

        <p>
          Discover students who can teach what you want to learn
          and learn what you can teach.
        </p>
      </div>

      {/* Search Information */}
      <div className="match-search-info">

        <Search size={20} />

        <span>
          {search
            ? `Showing results for "${search}"`
            : "Browse students and discover new skills"}
        </span>

      </div>

      {/* Results */}
      {filteredStudents.length > 0 ? (

        <div className="matches-grid">

          {filteredStudents.map((student) => (

            <div className="match-card" key={student.id}>

              {/* Student */}
              <div className="match-header">

                <img
                  src={student.avatar}
                  alt={student.name}
                />

                <div>
                  <h3>{student.name}</h3>

                  <p>
                    {student.department}
                  </p>

                  <div className="rating">
                    <Star size={15} fill="currentColor" />
                    {student.rating}
                  </div>
                </div>

              </div>


              {/* Teaches */}
              <div className="match-section">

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


              {/* Wants */}
              <div className="match-section">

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


              {/* Button */}
              <button
                className="request-button"
                onClick={() => onRequest(student)}
              >
                <Send size={16} />
                Send Swap Request
              </button>

            </div>

          ))}

        </div>

      ) : (

        <div className="empty-state">

          <div className="empty-icon">
            🔍
          </div>

          <h2>No matching students found</h2>

          <p>
            Try searching for another skill such as Python,
            Design, JavaScript or Photography.
          </p>

        </div>

      )}

    </main>
  );
}

export default Matches;
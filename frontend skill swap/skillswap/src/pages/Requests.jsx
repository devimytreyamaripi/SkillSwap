import {
  Check,
  X,
  Clock,
  Send,
} from "lucide-react";

function Requests() {
  const requests = [
    {
      id: 1,
      name: "Ishita Verma",
      department: "Information Technology",
      avatar: "https://i.pravatar.cc/100?img=44",
      message: "I would love to learn Python from you.",
      skill: "Python",
      status: "pending",
      time: "2 hours ago",
    },

    {
      id: 2,
      name: "Arjun Rao",
      department: "Computer Science",
      avatar: "https://i.pravatar.cc/100?img=13",
      message: "Can we exchange Sketching and Python?",
      skill: "Sketching",
      status: "pending",
      time: "Yesterday",
    },

    {
      id: 3,
      name: "Rohan Mehta",
      department: "ECE",
      avatar: "https://i.pravatar.cc/100?img=12",
      message: "Let's learn Machine Learning together.",
      skill: "Machine Learning",
      status: "accepted",
      time: "2 days ago",
    },
  ];

  return (
    <main className="page-content">

      <div className="page-title">

        <p className="hero-label">
          SKILL EXCHANGE
        </p>

        <h1>Swap Requests</h1>

        <p>
          Manage students who want to exchange
          skills with you.
        </p>

      </div>


      <div className="request-tabs">

        <button className="active-tab">
          Received Requests
        </button>

        <button>
          Sent Requests
        </button>

      </div>


      <div className="requests-list">

        {requests.map((request) => (

          <div
            className="full-request-card"
            key={request.id}
          >

            <div className="request-profile">

              <img
                src={request.avatar}
                alt={request.name}
              />

              <div>

                <h3>
                  {request.name}
                </h3>

                <p>
                  {request.department}
                </p>

                <span className="request-time">
                  <Clock size={14} />
                  {request.time}
                </span>

              </div>

            </div>


            <div className="request-message">

              <span>
                Skill Request
              </span>

              <p>
                {request.message}
              </p>

              <strong>
                Wants to learn: {request.skill}
              </strong>

            </div>


            <div className="request-status">

              {request.status === "pending" ? (

                <>
                  <button className="accept-request">
                    <Check size={17} />
                    Accept
                  </button>

                  <button className="decline-request">
                    <X size={17} />
                    Decline
                  </button>
                </>

              ) : (

                <div className="accepted-status">
                  <Check size={17} />
                  Accepted
                </div>

              )}

            </div>

          </div>

        ))}

      </div>


      {/* Sent request info */}

      <div className="sent-info">

        <Send size={22} />

        <div>

          <h3>
            Your skill swaps are growing!
          </h3>

          <p>
            Once a request is accepted, you can start
            chatting and plan your skill exchange.
          </p>

        </div>

      </div>

    </main>
  );
}

export default Requests;
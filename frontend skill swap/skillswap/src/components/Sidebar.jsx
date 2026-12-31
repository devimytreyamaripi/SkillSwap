import {
  Home,
  UserRound,
  UsersRound,
  MessageSquare,
  Inbox,
  Star,
  Settings,
  Repeat2,
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Home", icon: Home },
    { name: "My Profile", icon: UserRound },
    { name: "Find Matches", icon: UsersRound },
    { name: "Messages", icon: MessageSquare },
    { name: "Requests", icon: Inbox },
    { name: "Ratings & Reviews", icon: Star },
    { name: "Settings", icon: Settings },
  ];

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="brand">

        <div className="brand-logo">
          <Repeat2 size={32} />
        </div>

        <div>
          <h1>
            Skill<span>Swap</span>
          </h1>

          <p>Learn · Teach · Grow Together</p>
        </div>

      </div>

      {/* Navigation */}
      <nav className="side-nav">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >

              <Icon size={22} />

              <span>{item.name}</span>

              {item.name === "Requests" && (
                <span className="notification-badge">
                  2
                </span>
              )}

            </button>
          );
        })}

      </nav>

      {/* Bottom Promotion */}
      <div className="sidebar-promo">

        <div className="promo-icon">
          🤝
        </div>

        <h3>
          Exchange Skills
          <br />
          Build Connections
          <br />
          Grow Together
        </h3>

        <button
          onClick={() => setActivePage("Find Matches")}
        >
          Explore Now →
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
import {
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

function Topbar({ search, setSearch }) {
  return (
    <header className="topbar">

      {/* Search */}
      <div className="search-box">

        <Search size={21} />

        <input
          type="text"
          placeholder="Search for skills, e.g., Python, Dance, Design..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* User Area */}
      <div className="topbar-right">

        <button className="icon-button">
          <Bell size={23} />
        </button>

        <img
          className="user-avatar"
          src="https://i.pravatar.cc/100?img=49"
          alt="User"
        />

        <div className="user-name">

          <strong>Moukthika</strong>

          <ChevronDown size={18} />

        </div>

      </div>

    </header>
  );
}

export default Topbar;
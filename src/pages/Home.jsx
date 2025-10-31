import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUsers() {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        const { data } = await supabase
          .from("users")
          .select("id, name")
          .neq("id", storedUser.id);

        setUsers(data || []);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    }
    fetchUsers();
  }, []);

  const openChat = (user) => {
    navigate(`/chat/${user.id}`, { state: { user } });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <h1 className="home-title">Chats</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {users.length > 0 ? (
        <div className="user-grid">
          {users.map((user) => (
            <div
              key={user.id}
              className="user-card"
              onClick={() => openChat(user)}
            >
              <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div className="user-info">
                <h2 className="user-name">{user.name}</h2>
                <p className="user-subtext">Tap to chat</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-users">No users found</p>
      )}
    </div>
  );
}

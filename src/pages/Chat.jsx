import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { IoIosArrowBack } from "react-icons/io";

export default function Chat() {
  const { id: receiverId } = useParams();
  const { state } = useLocation();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const senderId = storedUser?.id;
  const receiverName = state?.user?.name || "Chat";

  // Fetch messages
  const fetchMessages = async () => {
    if (!senderId || !receiverId) return;

    const { data, error } = await supabase
      .from("chat")
      .select("*")
      .or(
        `and(sender_id.eq.${senderId},receiver_id.eq.${receiverId}),and(sender_id.eq.${receiverId},receiver_id.eq.${senderId})`
      )
      .order("created_at", { ascending: true });

    if (!error) setMessages(data || []);
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 1000);
    return () => clearInterval(interval);
  }, [receiverId, senderId]);

  const sendMessage = async () => {
    if (!message.trim()) return;
    await supabase.from("chat").insert([
      {
        sender_id: senderId,
        receiver_id: receiverId,
        message,
      },
    ]);
    setMessage("");
    fetchMessages();
  };

  // Helper: format date
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Helper: format time
  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  let lastDate = "";

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div
          style={{
            display: "flex",
            alignSelf: "start",
            alignItems: "center",
          }}
        >
          <IoIosArrowBack
            style={{ marginRight: "5px", cursor: "pointer" }}
            onClick={() => navigate("/home")}
          />
          <div className="avatar" style={{ marginRight: "4px" }}>
            {receiverName.charAt(0).toUpperCase()}
          </div>
          {receiverName}
        </div>
      </div>

      <div className="messages">
        {messages.map((msg, index) => {
          const msgDate = formatDate(msg.created_at);
          const showDate = msgDate !== lastDate;
          lastDate = msgDate;

          return (
            <React.Fragment key={msg.id}>
              {showDate && (
                <div
                  className="date-divider"
                  style={{ display: "flex", justifyContent: "center" }}
                >
                  <span>{msgDate}</span>
                </div>
              )}

              {/* Wrapper to isolate message + time */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems:
                    msg.sender_id === senderId ? "flex-end" : "flex-start",
                  marginBottom: "6px",
                }}
              >
                <div
                  className={`message ${
                    msg.sender_id === senderId ? "sent" : "received"
                  }`}
                  style={{ maxWidth: "70%" }}
                >
                  {msg.message}
                </div>
                <div
                  className="time"
                  style={{
                    fontSize: "0.75rem",
                    color: "gray",
                    marginTop: "2px",
                    textAlign: msg.sender_id === senderId ? "right" : "left",
                  }}
                >
                  {formatTime(msg.created_at)}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>➤</button>
      </div>
    </div>
  );
}

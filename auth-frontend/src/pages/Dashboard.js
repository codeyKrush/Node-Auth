import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const likedItems = [
    { id: 1, title: "Modern Lamp", category: "Furniture", color: "#FFD700" },
    { id: 2, title: "Wireless Headphones", category: "Electronics", color: "#FF6B6B" },
    { id: 3, title: "Abstract Painting", category: "Art", color: "#4ECDC4" },
    { id: 4, title: "Coffee Maker", category: "Kitchen", color: "#1A535C" },
  ];

  useEffect(() => {
    api.get("/dashboard")
      .then((res) => setUser(res.data.user || res.data))
      .catch(() => {
        logout();
        navigate("/login");
      });
  }, [navigate]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-nav">
        <div>
          <h2>Hello, {user?.name || "User"}</h2>
          <span style={{color: '#888'}}>Here is what you have liked recently</span>
        </div>
        <button 
            onClick={() => { logout(); navigate("/login"); }}
            style={{ width: 'auto', padding: '10px 20px', background: '#333', borderColor: '#333' }}
        >
            Logout
        </button>
      </div>

      <div className="section-title">My Favorites ❤️</div>
      
      <div className="likes-grid">
        {likedItems.map((item) => (
          <div key={item.id} className="like-card">
            {/* Colorful placeholder for image */}
            <div className="card-image" style={{backgroundColor: item.color, color: 'white'}}>
               {item.title[0]}
            </div>
            <div className="card-info">
              <div className="card-title">{item.title}</div>
              <div className="card-cat">{item.category}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
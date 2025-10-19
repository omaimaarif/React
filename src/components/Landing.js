import React from "react";
import "./Landing.css";
const avatar = "https://i.pravatar.cc/150?img=3"; // رابط صورة عشوائية

export default function Landing() {
  return (
    <div className="landing">
      <img src={avatar} alt="avatar" className="avatar" />
      <h1>John Doe</h1>
      <p>Front-End Developer passionate about building web experiences.</p>
    </div>
  );
}

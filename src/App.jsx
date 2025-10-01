import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useState } from "react";
import Footer from "./components/Footer.jsx";
import FriendOrEnemy from "./components/FriendOrEnemy.jsx";

import React from "react";

let useUser = "user2";
let user = {};

if (useUser === "user1") {
  user = {
    name: "Bugs Bunny",
    imgUrl: "https://images.brickset.com/sets/large/71030-2.jpg?202104010941",
    jobTitle: "Carrot Eater",
    phone: "284-728-6690",
  };
} else {
  user = {
    name: "Daffy Duck",
    imgUrl: "https://images.brickset.com/sets/large/71030-7.jpg?202104010942",
    jobTitle: "Rabbit Chaser",
    phone: "284-728-6690",
  };
}

const imgFrame = {
  maxWidth: 200,
  border: "1px solid #000",
};

function Avatar() {
  return (
    <div style={imgFrame}>
      <img
        className="mainImage"
        src={user.imgUrl}
        alt={`Photo of ${user.name}`}
        style={{
          display: "block",
          width: "100%",
          height: "auto",
        }}
      />
    </div>
  );
}

function NameDisplay({ name }) {
  return <h1>Bugs Bunny (using: {name})</h1>;
}

function JobTitle() {
  return <h2>{`${user.name}'s job is a ${user.jobTitle}`}</h2>;
}

// ===== Provided ContactPhone (example with props) =====
function ContactPhone({ phone }) {
  return <p>Phone: {phone}</p>;
}

const friends = [
  {
    key: 1,
    name: "Road Runner",
    imgUrl: "https://images.brickset.com/sets/large/71030-4.jpg?202104010942",
  },
  {
    key: 2,
    name: "Tweety Bird",
    imgUrl: "https://images.brickset.com/sets/large/71030-5.jpg?202104010942",
  },
];

const enemies = [
  {
    name: "Wile E. Coyote",
    imgUrl: "https://images.brickset.com/sets/large/71030-3.jpg?202104010942",
  },
  {
    name: "Sylvester the Cat",
    imgUrl: "https://images.brickset.com/sets/large/71030-6.jpg?202104010942",
  },
];

const contentName = {
  aboutMe: {
    name: "About Me",
    content:
      "This is the content for the about me section. Lorem ipsum dolor sit amet consectetur adipisicing elit. At distinctio dolorem a reiciendis culpa. Similique incidunt, harum recusandae obcaecati, itaque consequatur voluptas, sed placeat reiciendis nisi aliquid vel voluptatum quia.",
  },
  education: {
    name: "Education",
    content:
      "When it comes to carrots, I'm all self taught. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ab dolores possimus expedita sint deserunt quis saepe, animi, esse quia fugiat totam laborum ex hic nobis quo quasi! Alias, placeat quas.",
  },
};

function DisplayContent({ section }) {
  const content = contentName[section];
  // const content = contentName["aboutMe"];
  console.log(content);
  // console.log("line 2: " + content.content);
  return (
    <>
      <h2>{content.name}</h2>
      <p>{content.content}</p>
    </>
  );
}

function MyButton() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button className="btn btn-primary m-2" onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}

function MyButton2({ count, onClick }) {
  return (
    <button className="btn btn-primary m-2" onClick={onClick}>
      Clicked {count} times
    </button>
  );
}

// function Card({ children }) {
//   return (
//     <div className="card">
//       <div className="card-body">
//         <h5 className="card-title"></h5>
//         {children}
//       </div>
//     </div>
//   );
// }

// ===== Main App =====
export default function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      {/* Header */}
      <Avatar />
      <NameDisplay name={useUser} />

      <JobTitle />

      <DisplayContent section="aboutMe" />
      <DisplayContent section="education" />

      {/* Contact */}
      <h3>Contact</h3>
      <ContactPhone phone={user.phone} />

      <Footer />

      {/* buttons */}
      <div className="row">
        <div className="col-4">
          <h3>Counters that update separately</h3>
          Button 1: <MyButton />
          <br />
          Button 2: <MyButton />
        </div>
        <div className="col-4">
          <h3>Counters that update together</h3>
          Button 1: <MyButton2 count={count} onClick={handleClick} />
          <br />
          Button 2: <MyButton2 count={count} onClick={handleClick} />
        </div>
      </div>

      {/* friend or enemy */}
      {useUser === "user1" ? (
        <FriendOrEnemy title="Friends" who={friends} />
      ) : (
        <FriendOrEnemy title="Enemies" who={enemies} />
      )}
    </div>
  );
}

// TODO: Write an ExperienceItem component (with props: role, company, years)
// TODO: Write a SkillItem component (with props: name)
// TODO: Write a ContactEmail component (with props: email)

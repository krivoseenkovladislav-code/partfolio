import React from "react";
import me from "../assets/avatar/me.jpg";
import cat from "../assets/avatar/cat.jpg";
import "../App.css";

function About() {
  return (
    <section id="about">
      <div className="section-box">
        <h2>About me</h2>
        <p className="first"> 
          -My name is Vladislav, but you can call me Vlad (it's easier to pronounce).
        </p>

        <p>
        -I'm currently a student at Saddleback College and a beginner developer with little experience but high ambitions.
        </p>

        <p>
        -I'm interested in learning C++ and, more recently, languages for design and the web in general. 
           I also have a basic understanding of Python and JavaScript and plan to study them in more detail in the future.
        </p>

        <p>
        -I'm not sure about my career choice yet, as I'd like to delve deeper into both coding and higher mathematics. 
           However, I see myself in full-stack, automation engineering, and software engineering.
        </p>

           <br></br>

        <p>Nice to meet you!</p>
      </div>

      <div>
        <div className="photo-box">
        <img src={me} alt="Me" className="about-photo" />
        <div className="capt">
        <p className="captsize"> &nbsp; Me </p>
        </div>

        <img src={cat} alt="Cat" className="about-photo" />
        <div className="capt">
        <p className="captsize"> &nbsp; My super cat  <p className="show"> &nbsp; &nbsp; &nbsp; &nbsp;(Decided to show of)</p></p>
        </div>
      </div>
      
      </div>

    </section>
  );
}
export default About;
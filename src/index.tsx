import React from 'react';
// import { ChevronDown, ChevronUp } from 'lucide-react';
import './index.css';
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const navigate = useNavigate();

return (
    <section id="home" className="hero-section">
      {/* Hero Section */}
<div className="hero-section">
  <div className="hero-banner">
    {/* Floating Circular Logo (Left) */}
    <img 
      src="/Har Dil hai Khaas logo.png"
      alt="Har Dil Hai Khaas" 
      className="floating-logo"
    />

    {/* Background Banner Image */}
    <img 
      src="/Image_2.png" 
      alt="Banner"
      className="hero-background"
    />
  </div>

  <div className="hero-content">
    <h1 className="hero-title">HAR DIL HAI KHAAS</h1>
    <h3 className="hero-subtitle"># Every Heart Matters</h3>
  </div>
</div>
      {/* Introduction */}
      <div className="content-container">
        <div className="intro-section fade-in">
          <p className="arrhythmia-text">
            Cardiovascular disease remains one of the leading causes of death and hospitalization in India, 
            accounting for nearly one in four deaths nationwide*. While many chronic conditions can be prevented 
            or effectively managed, lack of awareness, late diagnosis, and limited understanding of symptoms 
            often delay timely care. This gap highlights the need for large-scale public health
             initiatives focused on education and early detection.

          </p>
        </div>

        {/* About Section */}
        <div className="about-section">
          <h2 className="section-heading">About the Initiative</h2>
          <p className="arrhythmia-text">
           <strong> Har Dil Hai Khaas </strong>is a Medtronic India public awareness program that aims
            to improve understanding of heart rhythm disorders, heart failure, and
            coronary artery disease among the general public. The initiative focuses on
            increasing awareness of symptoms and risk factors, encouraging timely
            diagnosis through regular cardiac check-ups, and educating patients and
            families about available treatments, including advanced device-based
            therapies. As a global leader in medical technology, Medtronic brings
            innovations ranging from coronary stents to pacemakers, ICDs, and CRT
            devices that restore and support healthy heart function. Through this
            program, Medtronic seeks to bridge the gap between awareness and
            action, reinforcing that heart health is not just about survival but about a
            better quality of life.
          </p>
        </div>

        {/* <div className="divider" /> */}


{/* Did You Know Section (Image + Text Grid) */}
<div className="grid-section">
  <div className="grid-image">
    <img
      src="/Did you know.png"
      alt="Heart Health Awareness"
      className="info-image"
    />
  </div>  

  <div className="grid-content">
    <h2 className="arrhythmia-heading">Did You Know?</h2>
    <ul className="arrhythmia-text">
      <li>
        Coronary artery disease (CAD) accounts for 
        <strong> 16.2% of global deaths,</strong> making it the leading contributor 
        to the global cardiovascular disease burden.
      </li>
      <li>
        The burden of cardiac arrhythmias is estimated to span 
        <strong> 1.5%–5% </strong>of the general population.
      </li>
      <li>
        <strong>8–10 million</strong> Indians live with heart failure – a major cause of 
        cardiac admissions.
      </li>
    </ul>
  </div>
</div>

        {/* <div className="divider" /> */}
{/* ARRHYTHMIA SECTION */}

<div className="arrhythmia-wrapper">

  
{/* Main Header Block */}
<div className="arrhythmia-container">

  {/* LEFT: Text Section */}
  <div className="arrhythmia-left">
    <h2 className="arrhythmia-heading">
      Know the rhythm – <br /> about Arrhythmias
    </h2>

    <p className="arrhythmia-text">
      When your heart beats too fast, too slow, or irregularly, it’s called an arrhythmia.
      This happens when the heart’s electrical signals don't function as they should.
    </p>
  </div>

  {/* RIGHT: Image */}
  <div className="arrhythmia-right">
    <img
      src="/Image_1.png"
      alt="Heart rhythm"
      className="arrhythmia-img"
    />
  </div> 

</div>



  {/* Bradycardia */}
  <div className="arrhythmia-item">
    <h3 className="sub-heading">What is Bradycardia?</h3>
    <p className="small-title">Slow heart rate</p>
    <p className="arrhythmia-description">
      <strong>Bradycardia is a slow or irregular heart rhythm, </strong>usually fewer than 60 beats
per minute. At this rate, the heart is not able to pump enough oxygen-rich
blood to your body during normal activity or exercise.
    </p>
  </div>

  {/* Tachycardia */}
  <div className="arrhythmia-item">
    <h3 className="sub-heading">What is Tachycardia?</h3>
    <p className="small-title">Fast Heart Rate</p>
    <p className="arrhythmia-description">
     <strong> Tachycardia is a fast heart rate, more than 100 beats per minute, </strong>that can
either start in the heart's lower chambers (ventricles) or upper chambers
(atria). At these elevated rates, the heart is not able to efficiently pump
oxygen-rich blood to the rest of your body.
    </p>
  </div>
  <div className="arrhythmia-item">

    {/* CTA */}
  <button
    className="cta-button secondary"
    onClick={() => navigate("/arrhythmia-details")}
  >
    Know More 
  </button>
  </div>
</div>
        {/* <div className="divider" /> */}

        {/* CAD Section */}
<div className="condition-card">
  <h3 className="sub-heading">About Coronary Artery Disease</h3>
  <p className="arrhythmia-description">
    Coronary artery disease (CAD) is a heart disease that causes an inadequate supply of blood to the heart
     muscle - a potentially damaging condition. Coronary artery disease is the leading cause of death and disability around the world.
  </p>
  <p className="small-title">Causes</p>
  <p className="arrhythmia-description">
    Coronary artery disease occurs when plaque made of cholesterol, calcium,
and other substances builds up inside the arteries, causing them to narrow
and harden. This reduces blood and oxygen flow to the heart.
  </p>
   {/* CTA */}
  <button
    className="cta-button secondary"
    onClick={() => navigate("/AboutCAD")}
  >
    Know More 
  </button>
</div>


{/* Heart Failure Section */}
<div className="condition-card">
  <h3 className="sub-heading">About Heart Failure</h3>
  <p className="arrhythmia-description">
    Heart failure, also known as congestive heart failure, occurs when your heart
isn’t pumping enough blood to meet your body’s needs. As a result, fluid
may build up in the legs, lungs, and in other tissues throughout the body.
  </p>
  <p className="small-title">Causes</p>
  <p className="arrhythmia-description">
          Heart failure can occur for several reasons. Common causes of heart failure
      include: <br />
      •  Coronary artery disease <br />
      • Previous heart attack (myocardial infarction) <br />
      • High blood pressure (hypertension) <br />
      • Valve disease <br />
      • Congenital heart disease (condition you are born with) <br />
      • Cardiomyopathy (enlarged heart) <br />
      • Endocarditis <br />
      • Myocarditis (infection of the heart) <br />
      • Diabetes
        </p>
   {/* CTA */}
  <button
    className="cta-button secondary"
    onClick={() => navigate("/HeartFailure")}
  >
    Know More 
  </button>
</div>

{/* Call to Action */}
<div className="cta-section">
  <h2 className="sub-heading">Talk to Your Cardiologist Today</h2>
  <p className="arrhythmia-description">
    If you have symptoms or concerns about your heart rhythm, don’t wait,
schedule a visit with your nearest cardiologist. Getting the right diagnosis
and timely treatment can make a big difference in your heart health.
  </p>
   {/* CTA */}
  <button
    className="cta-button secondary"
    onClick={() => navigate("/TalkToCardiologist")}
  >
    Know More 
  </button>
</div>
        {/* <div className="divider" /> */}

{/* References Section */}
<div className="references-section">

  <h3 className="references-title">References:</h3>

  <ol className="reference-list">
    <li>
      Prabhakaran, D., Jeemon, P., & Roy, A. (2016). Cardiovascular diseases in India. Circulation,
      133(16), 1605–1620. https://doi.org/10.1161/circulationaha.114.008729
    </li>

    <li>
      Ralapanawa U, Sivakanesan R. Epidemiology and the Magnitude of Coronary Artery Disease
      and Acute Coronary Syndrome: A Narrative Review. J Epidemiol Glob Health. 2021 Jun;
      11(2):169-177. doi: 10.2991/jegh.k.201217.001. PMID: 33605111; PMCID: PMC8242111.
    </li>

    <li>
      Desai DS, Hajouli S. Arrhythmias. [Updated 2023 Jun 5]. In: StatPearls [Internet]. Treasure
      Island (FL): StatPearls Publishing; 2025 Jan-. Available from:
      https://www.ncbi.nlm.nih.gov/books/NBK558923/
    </li>

    <li>
      The current situation. (n.d.). https://www.iccnhfr.org/the-current-situation
    </li>

    <li>
      Doenst T, Thiele H, Haasenritter J, Wahlers T, Massberg S, Haverich A. The Treatment of
      Coronary Artery Disease—Current Status Six Decades After the First Bypass Operation.
      Dtsch Arztebl Int. 2022 Oct 21;119(42):716‐723. doi: 10.3238/arztebl.m2022.0277. PMID:
      35912444; PMCID: PMC9835700.
    </li>
  </ol>
</div>
      </div>
    </section>
  );
};

export default Home;
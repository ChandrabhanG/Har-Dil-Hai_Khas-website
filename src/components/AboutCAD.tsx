import React from "react";
import "../styles/cad.css";
import { useNavigate } from "react-router-dom";

const AboutCAD: React.FC = () => {

  const navigate = useNavigate();
  const handleBack = () => navigate(-1);

  return (
    <div className="cad-container">

      <div className="back-btn-right">
  <button className="cta-button secondary" onClick={handleBack}>⬅ Back</button>
</div>

      <h1 className="cad-title">About Coronary Artery Disease</h1>

      <p className="cad-text">
        Coronary artery disease (CAD) is a heart disease that causes an inadequate supply of blood to the heart muscle - a potentially damaging condition.
         Coronary artery disease is the leading cause of death and disability around the world.
      </p>

      <h2 className="cad-heading">Cause</h2>
      <p className="cad-text">
        Coronary artery disease occurs when plaque made of cholesterol, calcium,
and other substances builds up inside the arteries, causing them to narrow
and harden. This reduces blood and oxygen flow to the heart.

      </p>

      <h2 className="cad-heading">Symptoms</h2>
      <p className="cad-text">
        Coronary artery disease develops slowly, and symptoms often appear only
when blockages become significant. They may occur during physical activity
or even at rest.
      </p>

      <p className="cad-subheading">Common symptoms include:</p>

<div className="cad-grid">
  <ul className="cad-list">
    <li>Chest discomfort or pain (angina)</li>
    <li>Fatigue with exertion</li>
    <li>Swelling in the feet</li>
  </ul>

  <ul className="cad-list">
    <li>Pain in your shoulder or arm</li>
    <li>Shortness of breath</li>
    <li>Women may have atypical chest pain such as sharp pain in abdomen or back</li>
  </ul>
</div>


      <p className="cad-warning">
        If you notice any of these symptoms, talk to your cardiologist. 
        Seek emergency help if you suspect a heart attack.
      </p>

      <h2 className="cad-heading">Risk Factors</h2>
      <div className="cad-grid">
        <ul className="cad-list">
          <li>Age (men over 45, women over 55)</li>
          <li>Smoking</li>
          <li>High LDL (“bad”) cholesterol and <br /> low HDL (“good”) cholesterol </li>
          <li>Being overweight or obese</li>
          <li>Chest radiation therapy</li>
        </ul>

        <ul className="cad-list">
          <li>Family history of heart disease</li>
          <li>High blood pressure</li>
          <li>Diabetes and other related conditions</li>
          <li>Physical inactivity</li>
          <li>Chronic stress</li>
        </ul>
      </div>

      
      <h2 className="cad-heading">Diagnosis</h2>
<p className="cad-subheading">Common tests include:</p>

<div className="cad-grid">
  <ul className="cad-list">
    <li>Electrocardiogram (ECG/EKG)</li>
    <li>Stress or nuclear stress test</li>
    <li>Angiography</li>
    <li>Blood tests</li>
  </ul>

  <ul className="cad-list">
    <li>Echocardiogram (ECHO)</li>
    <li>CT or MR angiography</li>
    <li>Intravascular ultrasound (IVUS)</li>
  </ul>
</div>


      <h2 className="cad-heading">Treatment Options</h2>
      <p className="cad-text">
        The treatment of Coronary Artery Disease (CAD) aims to relieve symptoms,
improve blood flow to the heart, and prevent complications such as heart
attacks. Treatment options include medical management, percutaneous
coronary intervention (PCI) with stent implantation, and coronary artery
bypass grafting (CABG). The choice depends on the severity and pattern of
the disease.
      </p>

      <h3 className="cad-subheading">Medical (Conservative) Management</h3>
      <p className="cad-text">
        Conservative treatment focuses on slowing disease progression and
controlling symptoms through:
      </p>
      <ul className="cad-list">
        <li> <strong>Lifestyle changes</strong> – diet modification, regular exercise, and quitting
smoking.</li>
        <li><b>Medications</b></li>
      </ul>

      <h3 className="cad-subheading">Percutaneous Coronary Intervention (PCI) - Stent Therapy</h3>
      <p className="cad-text">
       PCI is a <b>minimally invasive procedure </b>used to open narrowed or blocked
coronary arteries and restore normal blood flow. It involves inserting a stent,
a small mesh tube, into the artery to keep it open. It provides <b>rapid
symptom relief </b>and improves quality of life by reducing angina and
exercise-related discomfort. In <b> acute heart attacks (myocardial infarction),</b>
PCI is the <b> first-line, life-saving therapy, </b>improving survival rates.
      </p>

      <p className="cad-subheading">Modern innovations in PCI include:</p>
      <ul className="cad-list">
        <li><b>Drug-eluting stents (DES)</b> – coated with medication to prevent renarrowing.</li>
        <li><strong>Ultra-thin and bioresorbable stents</strong> – for improved vessel healing.</li>
        <li> <b>Advanced imaging and robotics </b>(IVUS, OCT, FFR-based PCI) for
precision and safety.</li>
      </ul>


<div className="back-btn-right">
  <button className="cta-button secondary" onClick={handleBack}>⬅ Back</button>
</div>
    </div>
  );
};

export default AboutCAD;

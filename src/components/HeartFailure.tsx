import React from "react";
import "../styles/cad.css";
import { useNavigate } from "react-router-dom";

const HeartFailure: React.FC = () => {
  const navigate = useNavigate();
  const handleBack = () => navigate(-1);

  return (
    <div className="cad-container">
      <div className="back-btn-right">
  <button className="cta-button secondary" onClick={handleBack}>⬅ Back</button>
</div>

      <h1 className="cad-title">About Heart Failure</h1>

      <p className="cad-text">
        Heart failure, also known as congestive heart failure, occurs when your
        heart isn’t pumping enough blood to meet your body’s needs. As a result,
        fluid may build up in the legs, lungs, and in other tissues throughout
        the body.
      </p>

      {/* Causes */}
      <h2 className="cad-heading">Causes</h2>
      <p className="cad-text">
        Heart failure can occur for several reasons. Common causes of heart
        failure include:
      </p>

      <div className="cad-grid">
        <ul className="cad-list">
          <li>Coronary artery disease</li>
          <li>Previous heart attack (myocardial infarction)</li>
          <li>Congenital heart disease (condition you are born with) </li>
          <li>Endocarditis</li>
          <li>Diabetes</li>
        </ul>

        <ul className="cad-list">
          <li>Valve disease</li>
          <li>High blood pressure (hypertension)</li>
          <li>Cardiomyopathy (enlarged heart)</li>
          <li>Myocarditis (infection of the heart)</li>
        </ul>
      </div>

      {/* Symptoms */}
      <h2 className="cad-heading">Symptoms</h2>
      <p className="cad-text">
        Heart failure symptoms aren't always obvious. Some people in the very early
stages of heart failure may have no symptoms at all.
      </p>

      <p className="cad-text">
        Because of the heart's inability to efficiently pump blood and supply your
organs, you may experience a number of symptoms, including:
      </p>

      <ul className="cad-list">
        <li>Shortness of breath</li>
        <li>Swelling of the feet and legs</li>
        <li>Lack of energy, fatigue</li>
        <li>Difficulty sleeping at night due to breathing problems</li>
        <li>Swollen or tender abdomen, loss of appetite</li>
        <li>Cough with “frothy” mucus or phlegm</li>
        <li>Increased urination at night</li>
        <li>Confusion</li>
        <li>Impaired memory</li>
      </ul>

      {/* Risk Factors */}
      <h2 className="cad-heading">Risk Factors</h2>

      <div className="cad-grid">
        <ul className="cad-list">
          <li>High blood pressure (hypertension)</li>
          <li>Heart attack (myocardial infarction)</li>
          <li>Abnormal heart valves</li>
        </ul>

        <ul className="cad-list">
          <li>Enlargement of the heart (cardiomyopathy)</li>
          <li>Family history of heart disease</li>
          <li>Diabetes</li>
        </ul>
      </div>

      {/* Diagnosis */}
      <h2 className="cad-heading">Diagnosis</h2>
      <p className="cad-text">
        To rule out or confirm the diagnosis of heart failure, your cardiologist may
order one or several of these diagnostic tests:
      </p>

      <div className="cad-grid">
        <ul className="cad-list">
          <li>Echocardiogram</li>
          <li>Chest x-ray</li>
          <li>Cardiac catheterization</li>
        </ul>

        <ul className="cad-list">
          <li>Electrocardiogram (ECG)</li>
          <li>Exercise test (stress test)</li>
        </ul>
      </div>

      {/* Treatment Options */}
      <h2 className="cad-heading">Treatment Options</h2>

      <h4 className="cad-subheading"> • Cardiac resynchronization therapy</h4>
      <p className="cad-text">
        In some people with heart failure, the lower chambers of the heart don't
beat at the same time, forcing the heart to work harder. These people may
benefit from cardiac resynchronization therapy (CRT), which is an
implantable heart device, like a pacemaker.
      </p>

      <p className="cad-text">
       After the device system is implanted, an external computer, called a
programmer, located at your cardiologist's office or clinic, can be used to
program the heart device and retrieve information from your heart device
that will assist your cardiologist in your heart failure treatment.
There are two types of CRT Devices. Depending on your heart failure
condition, a Cardiac Resynchronization Therapy Pacemaker (CRT-P) or a
Cardiac Resynchronization Therapy Defibrillator (CRT-D) may be indicated.
      </p>

      

      <h4 className="cad-subheading"> • Lifestyle Changes</h4>
      <p className="cad-text">
        Your doctor may suggest quitting smoking, eating less salt, losing
        weight, and managing stress. These steps can ease symptoms and reduce
        strain on your heart.
      </p>

      <h4 className="cad-subheading"> • Heart Medications</h4>
      

      <h4 className="cad-subheading"> • Heart Surgery</h4>

      <div className="back-btn-right">
  <button className="cta-button secondary" onClick={handleBack}>⬅ Back</button>
</div>
      
    </div>
  );
};

export default HeartFailure;

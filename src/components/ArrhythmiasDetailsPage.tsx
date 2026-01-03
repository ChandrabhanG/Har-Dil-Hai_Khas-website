import React from "react";
import "../styles/ArrhythmiasDetailsPage.css";
import { useNavigate } from "react-router-dom";

const ArrhythmiasDetailsPage: React.FC = () => {

  const navigate = useNavigate();
  const handleBack = () => navigate(-1);

  return (
    <div className="arrhythmia-page">
      <div className="back-btn-right">
            {/* Top Back Button */}
      <button className="cta-button secondary" onClick={handleBack}>⬅ Back</button>
      </div>

      {/* Section 1: Overview */}
      <section className="section">
        <h2 className="section-title">Know the rhythm – about Arrhythmias</h2>

        <p className="section-text">
         When your heart beats too fast, too slow, or irregularly, it’s called an
arrhythmia. This happens when the heart’s electrical signals don’t function as
they should.

        </p>

        <div className="image-container">
          <img
            src="/Image_1.png" 
            alt="Arrhythmia diagram"
            className="diagram-img"
          /> 
        </div>

        <p className="reference-text">
          <strong>Reference for the Image:</strong> Wang, Ting‐Wei & Liu, Ting‐Tse.
          (2021). Electromagnetic Compatibility Issues in Medical Devices.
          10.5772/intechopen.96964.
        </p>
      </section>


      {/* Section 2: Bradycardia */}
      <section className="section">
        <h2 className="section-title">What is Bradycardia?</h2>
        <p className="small-heading">Slow Heart Rate</p>
        <p>
          <strong>Bradycardia is a slow or irregular heart rhythm,</strong> usually fewer than
          60 beats per minute. At this rate, the heart is not able to pump
          enough oxygen-rich blood during normal activity or exercise.
        </p>

        <div>
            <p className="small-heading">Causes</p>
            <ul>
              <li>Congenital heart disease</li>
              <li>Side effects of certain heart medications</li>
              <li>Age-related changes</li>
              <li>Scar tissue after a heart attack</li>
              <li>Sick sinus syndrome (faulty natural pacemaker)</li>
              <li>Heart block (disrupted electrical signals between heart chambers)</li>
            </ul>
          </div>
          <div>

            <p className="small-heading">Symptoms</p>
             
            <ul className="two-column-list">
              <li>Dizziness</li>
              <li>Shortness of breath</li>
              <div></div>
              <li>Fatigue</li>
              <li>Fainting</li>
            </ul>
            
             
          
      
        <p className="small-heading">Risk Factors</p>
        <ul className="two-column-list">
          <li>Existing heart disease</li>
          <li>Certain medications</li>
          <div></div>
          <li>Age 65+ </li>         
          <li>Recent heart surgery</li>
          
        </ul>
       
        </div>

        <p className="small-heading">Treatment Options</p>
        <p>
          Bradycardia treatment depends on its cause and your symptoms. If another
condition, such as hypothyroidism or medication side effects, is slowing
your heart rate, managing that issue or adjusting medicines may restore
normal rhythm.
        </p>
        <p>
          When the problem lies in the heart’s electrical system, a pacemaker may be
recommended. This small device, placed under the skin near the
collarbone, sends gentle electrical signals to maintain an adequate heart
rate and relieve symptoms. Leadless pacemakers are a newer, smaller type
of pacemaker designed to treat certain forms of bradycardia without the
traditional leads (wires) or chest incision.
        </p>
      </section>

    

      {/* Section 3: Tachycardia */}
      <section className="section">
        <h2 className="section-title">What is Tachycardia?</h2>

        <p className="small-heading">Fast Heart Rate</p>
        <p>
         <strong>Tachycardia is a fast heart rate, more than 100 beats per minute,</strong>  that can
either start in the heart's lower chambers (ventricles) or upper chambers
(atria). At these elevated rates, the heart is not able to efficiently pump
oxygen-rich blood to the rest of your body.
        </p>

        <p className="small-heading">Causes</p>
        <p>Tachycardia can occur for several reasons. Common causes of Tachycardia
include:
</p>
        <ul>
          <li>Heart-related conditions, such as high blood pressure</li>
          <li>Poor blood supply to the heart muscle due to coronary artery disease,
heart valve disease, heart failure, or heart muscle disease
(cardiomyopathy).</li>
          <li> Thyroid issues, lung disease, electrolyte imbalance, alcohol or drug use</li>
          <li>Emotional stress or excessive caffeine/alcohol</li>
        </ul>

        <p className="small-heading">Symptoms</p>
        <ul className="two-column-list">
          <li>Shortness of breath </li>
          <li>Dizziness</li>
          <li> Sudden weakness </li>
          <li>Fluttering in the chest</li>
          <li>Lightheadedness</li>
          <li>Fainting</li>
        </ul>

        <p className="small-heading">Risk Factors</p>
        <ul className="two-column-list">
          <li>Coronary artery disease</li>
          <li>Heart failure</li>
          <li>Previous heart attack </li>         
          <li>Congenital heart defects</li>
          <li>Chronic lung disease</li>
          <li>Inflammatory or degenerative heart disease</li>
        </ul>

        <p className="small-heading">Treatment Options</p>
        <p>Tachycardia can occur either in the ventricles (the heart’s lower chambers)
or in the atria (the upper chambers). The treatment plan depends on the
type and cause of tachycardia.
</p>
<p> Below are common treatment approaches based on the type of tachycardia:</p>

   <div>
    <h4>Ventricular Tachycardia (VT) Treatments</h4>
    <ul>
      <li>Medications</li>
      <li>Implantable Cardioverter Defibrillator (ICD)</li>
      <li>Automated External Defibrillator (AED)</li>
    </ul>

    <h4>Ventricular Fibrillation (VF) Treatments</h4>
    <ul>
      <li>External Defibrillation</li>
      <li>Implantable Cardioverter Defibrillator (ICD)</li>
      <li>Medications</li>
    </ul>

    <h4>Atrial Flutter Treatments</h4>
    <ul>
      <li>Medications</li>
    </ul>

    <h4>Atrial Fibrillation (AF) Treatments</h4>
    <ul>
         <li>Medications</li>
         <li>Cardiac Catheter Ablation</li>
         <li>Cardioversion</li>
         <li>Implantable Cardioverter Defibrillator (ICD)</li>
         <li>Surgery</li>
    </ul>
   </div>
      </section>

        <div className="back-btn-right">
  <button className="cta-button secondary" onClick={handleBack}>⬅ Back</button>
</div>
    </div>
  );
};

export default ArrhythmiasDetailsPage;

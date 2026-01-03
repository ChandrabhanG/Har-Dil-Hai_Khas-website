import React from "react";
import "../styles/cad.css";
import { useNavigate } from "react-router-dom";

const TalkToCardiologist: React.FC = () => {

  const navigate = useNavigate();
  const handleBack = () => navigate(-1);

  return (
    <div className="cad-container">

      <div className="back-btn-right">
  <button className="cta-button secondary" onClick={handleBack}>⬅ Back</button>
</div>

      {/* Page Title */}
      <h1 className="cad-title">Talk to Your Cardiologist Today</h1>

      <p className="cad-text">
        If you have symptoms or concerns about your heart rhythm, don’t wait, 
        schedule a visit with your nearest cardiologist. Getting the right 
        diagnosis and timely treatment can make a big difference in your heart health.
      </p>

      {/* Ask the Right Questions Section */}
      <div className="cad-bg">
      <h2 className="cad-heading">Ask the Right Questions:</h2>

      <ul className="cad-list checklist">
        <li>What is the main goal of my treatment, rhythm control, symptom relief, or heart protection?</li>
        <li>Am I a candidate for a pacemaker, ICD, ablation, stent, or CRT?</li>
        <li>Which of my medicines will I need to take for life?</li>
      </ul>
      </div>

      {/* FAQ Section */}
      <h2 className="cad-heading">Frequently Asked Questions</h2>

      <ol className="cad-ordered-list">
        <li>
          <span className="faq-question">How do I know if my heart problem is serious?</span>
          <p className="cad-text">
            If you feel chest pain, dizziness, shortness of breath, or a racing/slow 
            heartbeat, see a cardiologist right away.
          </p>
        </li>

        <li>
          <span className="faq-question">
            What’s the difference between a heart attack and a heart rhythm problem?
          </span>
          <p className="cad-text">
            A heart attack happens when blood flow to the heart is blocked. A 
            rhythm problem is when your heart beats too fast, too slow, or 
            irregularly.
          </p>
        </li>

        <li>
          <span className="faq-question">Can stress really affect my heart?</span>
          <p className="cad-text">
            Yes. Long-term stress can raise blood pressure and heart rate, 
            increasing your risk of heart disease.
          </p>
        </li>

        <li>
          <span className="faq-question">Are all irregular heartbeats dangerous?</span>
          <p className="cad-text">
            Not always, but only your doctor can tell which type you have and 
            whether it needs treatment.
          </p>
        </li>

        <li>
          <span className="faq-question">
            What are the latest treatments for heart rhythm disorders?
          </span>
          <p className="cad-text">
            Options include pacemakers (including leadless pacemakers), 
            implantable defibrillators (ICDs), and ablation therapy.
          </p>
        </li>

        <li>
          <span className="faq-question">
            I often feel tired or breathless, could it be heart failure?
          </span>
          <p className="cad-text">
            It could be. Fatigue and breathlessness are key warning signs, get 
            evaluated early.
          </p>
        </li>

        {/* ------------ */}
        <li>
          <span className="faq-question">
            What’s the difference between a stent and bypass surgery?
          </span>
          <p className="cad-text">
            A stent opens a blocked artery using a small tube; bypass surgery creates
a new route for blood flow.
          </p>
        </li>
        <li>
          <span className="faq-question">
            Can I live a normal life with a pacemaker or ICD?
          </span>
          <p className="cad-text">
            Absolutely. Most people return to daily activities with proper follow-up
and care.
          </p>
        </li>
        <li>
          <span className="faq-question">
            What should I ask during my next heart appointment?

          </span>
          <p className="cad-text">
            Ask about your treatment goal, medication plan, and whether you’re a
candidate for device therapy.

          </p>
        </li>
      </ol>

      <div className="back-btn-right">
  <button className="cta-button secondary" onClick={handleBack}>⬅ Back</button>
</div>
    </div>
  );
};

export default TalkToCardiologist;

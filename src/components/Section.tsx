import React from 'react';

interface SectionProps {
  title: string;
  items: string[];
}

const Section: React.FC<SectionProps> = ({ title, items }) => {
  return (
    <section className="mb-4">
      <h3 className="text-secondary">{title}</h3>
      <ul className="list-group list-group-flush">
        {items.map((item, idx) => (
          <li key={idx} className="list-group-item">{item}</li>
        ))}
      </ul>
    </section>
  );
};

export default Section;
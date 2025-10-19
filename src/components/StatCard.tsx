import React from 'react';

interface StatCardProps {
  icon: string;
  title: string;
  value: number;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value }) => {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <h3>{title}</h3>
        <p className="stat-number">{value.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default StatCard;
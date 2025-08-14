import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import './Analytics.css';

function Analytics() {
  const [weekly, setWeekly] = useState([]);
  const [monthly, setMonthly] = useState([]);
  const [yearly, setYearly] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get('http://localhost:5000/api/orders/analytics');
      setWeekly(res.data.weekly);
      setMonthly(res.data.monthly);
      setYearly(res.data.yearly);
    };
    fetchData();
  }, []);

  const renderChart = (data, title) => (
    <div className="analytics-chart-card">
      <h3 className="analytics-chart-title">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
          <XAxis dataKey="label" stroke="#778da9" />
          <YAxis stroke="#778da9" />
          <Tooltip contentStyle={{ backgroundColor: '#1b263b', color: '#fff', borderRadius: '10px' }} />
          <Line type="monotone" dataKey="total" stroke="#D4AF37" strokeWidth={3} dot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="analytics-container">
      <h2 className="analytics-title">Sales Analytics</h2>
      <div className="analytics-grid">
        {renderChart(weekly, 'Weekly Sales')}
        {renderChart(monthly, 'Monthly Sales')}
        {renderChart(yearly, 'Yearly Sales')}
      </div>
    </div>
  );
}

export default Analytics;

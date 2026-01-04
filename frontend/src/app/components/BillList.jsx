"use client"
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const BillList = () => {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/bills').then(res => setBills(res.data));
  }, []);

  return (
    <div>
      <h2>Saved Bills</h2>
      <ul>
        {bills.map(bill => (
          <li key={bill._id}>
            {bill.billNo} - {bill.partyName} - {bill.date}
            <button onClick={() => window.print()}>Print</button>
            <button>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BillList;

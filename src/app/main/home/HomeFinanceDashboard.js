import { Paper } from '@mui/material';
import React from 'react'

export default function HomeFinanceDashboard() {
    const finances = [
        {
          name: "Paid Salary",
          card_limit: "34,500.00",
          spent: "27,221.21",
          minimum: "27,221.21",
        },
        {
          name: "Total Staff Cost",
          card_limit: "34,500.00",
          spent: "27,221.21",
          minimum: "27,221.21",
        },
      ];
  return (
    <div className="mt-24">
        <p className="font-semibold text-[24px]">Finance dashboard</p>
        <div className="grid sm:grid-cols-2 gap-24 mt-24">
          {finances.map((f, i) => (
            <Paper key={i} className="p-24">
              <p className="font-semibold text-[18px]">{f.name}</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-24 mt-24">
                <div>
                  <p className="text-[16px] text-gray-500">Card Limit</p>
                  <p className="text-[24px] font-medium mt-8">{f.card_limit}</p>
                </div>
                <div>
                  <p className="text-[16px] text-gray-500">Spent</p>
                  <p className="text-[24px] font-medium mt-8">{f.spent}</p>
                </div>
                <div>
                  <p className="text-[16px] text-gray-500">Minimum</p>
                  <p className="text-[24px] font-medium mt-8">{f.minimum}</p>
                </div>
              </div>
            </Paper>
          ))}
        </div>
      </div>
  )
}

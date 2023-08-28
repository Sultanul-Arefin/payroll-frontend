import { Paper } from '@mui/material';
import React from 'react'
import { useTranslation } from 'react-i18next';

export default function HomeFinanceDashboard() {
  const { t } = useTranslation();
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
        <p className="font-semibold text-[24px]">{t('HomeFinance')}</p>
        <div className="grid sm:grid-cols-2 gap-24 mt-24">
            <Paper className="p-24">
              <p className="font-semibold text-[18px]">{t('HomePaidSalary')}</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-24 mt-24">
                <div>
                  <p className="text-[16px] text-gray-500">{t('HomeCardLimit')}</p>
                  <p className="text-[24px] font-medium mt-8">34,500.00</p>
                </div>
                <div>
                  <p className="text-[16px] text-gray-500">{t('HomeSpent')}</p>
                  <p className="text-[24px] font-medium mt-8">34,500.00</p>
                </div>
                <div>
                  <p className="text-[16px] text-gray-500">{t('HomeMinimum')}</p>
                  <p className="text-[24px] font-medium mt-8">34,500.00</p>
                </div>
              </div>
            </Paper>
            <Paper className="p-24">
              <p className="font-semibold text-[18px]">{t('HomeTotalStaffCost')}</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-24 mt-24">
                <div>
                  <p className="text-[16px] text-gray-500">{t('HomeCardLimit')}</p>
                  <p className="text-[24px] font-medium mt-8">34,500.00</p>
                </div>
                <div>
                  <p className="text-[16px] text-gray-500">{t('HomeSpent')}</p>
                  <p className="text-[24px] font-medium mt-8">34,500.00</p>
                </div>
                <div>
                  <p className="text-[16px] text-gray-500">{t('HomeMinimum')}</p>
                  <p className="text-[24px] font-medium mt-8">34,500.00</p>
                </div>
              </div>
            </Paper>
        </div>
      </div>
  )
}

import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";

export default function AfricanPayslip() {
    const { t } = useTranslation();
      const { id } = useParams();
      const [loader, setLoader] = useState(false);
      const navigate = useNavigate();
      const [viewsData, setViewsData] = useState({});
      // console.log(viewsData);
    
      const componentRef = useRef();
      const handlePrint = useReactToPrint({
        content: () => componentRef.current,
      });
    
      // get views data
      useEffect(() => {
        setLoader(true);
        const fetchData = async () => {
          try {
            const response = await fetch(
              `${process.env.REACT_APP_API_ROOT}/preview-german-payslip/${id}`,
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                },
              }
            );
    
            if (response.status === 401) {
              // Handle 401 Unauthorized
              navigate("/sign-in");
            } else {
              const jsonData = await response.json();
              console.log(jsonData);
    
              setViewsData(jsonData.data);
              setLoader(false);
            }
          } catch (error) {
            console.error(error);
            setLoader(false);
          }
        };
    
        fetchData();
      }, []);
  return (
    <section className="p-12 md:p-24 md:mx-auto md:max-w-[70%]">
      AfricanPayslip
      <div ref={componentRef} className="mx-12 md:mx-24">
        <PayslipInformation viewsData={viewsData} />
      </div>
      {!loader && (
        <div className="mt-24 flex flex-wrap justify-center gap-8">
          <Link to={"/payroll/payslip"}>
            <Button color="error" variant="contained" size="small">
              {t("Back")}
            </Button>
          </Link>
          <Button
            onClick={handlePrint}
            color="success"
            variant="contained"
            size="small"
          >
            {t("Print")}
          </Button>
          <Button color="secondary" variant="contained" size="small">
            {t("EmailPayslipVersion")}
          </Button>
          <Button color="success" variant="contained" size="small">
            {t("EmailStaffPayslipInDashboard")}
          </Button>
        </div>
      )}
    </section>
  );
}

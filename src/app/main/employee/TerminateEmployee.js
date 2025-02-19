import { Card } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";

export default function TerminateEmployee() {
  const{t}=useTranslation();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [attestationLetter, setAttestationLetter] = useState("");
  const [terminationLetter, setTerminationLetter] = useState("");

  const [view, setView] = useState(1);

  //get terminate employee data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/terminate-employee?employee_id=${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 404) {
          setError(jsonData.message);
          setLoading(false);
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        } else {
          setAttestationLetter(jsonData?.data?.attestation_letter);
          setTerminationLetter(jsonData?.data?.termination_letter);
        }
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <Card className="p-24 min-h-screen min-w-[80%] max-w-[80%] mx-auto m-12">
      <section className="flex gap-6">
        <button
          onClick={() => setView(1)}
          className={`px-12 py-8 rounded-full text-navy ${
            view === 1 && "bg-navy text-white"
          }`}
        >
          {t("AttestationLetter")}
        </button>
        <button
          onClick={() => setView(2)}
          className={`px-12 py-8 rounded-full text-navy ${
            view === 2 && "bg-navy text-white"
          }`}
        >
          {t("TerminationLetter")}
        </button>
      </section>
      {error !== null ? (
        <p className="text-red-500 text-3xl mt-48 text-center">{error}</p>
      ) : (
        <>
          {loading ? (
            <Loader />
          ) : (
            <>
              {view === 1 ? (
                <section>
                  <p className="text-xl font-semibold text-center mt-24">
                    Attestation Of Employee Paul Jonson
                  </p>
                  <p className="mt-24 font-semibold">
                    Date: {attestationLetter?.date}
                  </p>
                  <p className="font-semibold mt-12">Dear Sir/Madam,</p>
                  <p className="my-12">
                    We hereby attest that {attestationLetter?.employee_name} was
                    employeed by the BFIN SASU from{" "}
                    {attestationLetter?.joining_date} to{" "}
                    {attestationLetter?.termination_date} as{" "}
                    {attestationLetter?.designation}. And confirmed Paul Jonson
                    contractual release on the{" "}
                    {attestationLetter?.termination_date}.
                  </p>
                  <p className="font-semibold">Your Faithfully,</p>
                  <p className="font-semibold mt-12">Paul Jonson</p>
                  <p className="text-xl font-semibold text-center mt-24">
                    Attestation of payslip history for BFIN SASU from{" "}
                    {attestationLetter?.joining_date} to{" "}
                    {attestationLetter?.termination_date}
                  </p>
                  <table className="mt-24">
                    <tr className="bg-navy">
                      <th className="text-white p-8 border-2 border-navy">
                        Payment Date
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Month
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Gross Pay
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Fixed Pay
                      </th>
                    </tr>
                    {attestationLetter?.payslip_report?.map((or, i) => (
                      <tr key={i}>
                        <td className="p-8 border-2">{or?.payment_date}</td>
                        <td className="p-8 border-2">{or?.month}</td>
                        <td className="p-8 border-2">{or?.gross_pay}</td>
                        <td className="p-8 border-2">{or?.fixed_pay}</td>
                      </tr>
                    ))}
                  </table>
                  <p className="mt-24 text-xl font-semibold text-center">
                    Other Reports
                  </p>
                  <table className="mt-24">
                    <tr className="bg-navy">
                      <th className="text-white p-8 border-2 border-navy">
                        Month
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Fixed Pay
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Allowance
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Total Gross
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Ordinary Time
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Recuperated Hours
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Maternity Leave
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Holliday
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Sick Leave
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Overtime
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Bonus
                      </th>
                      <th className="text-white p-8 border-2 border-navy">
                        Double Overtime
                      </th>
                    </tr>
                    {attestationLetter?.other_report?.map((or, i) => (
                      <tr key={i}>
                        <td className="p-8 border-2">{or?.month}</td>
                        <td className="p-8 border-2">{or?.fixed_pay}</td>
                        <td className="p-8 border-2">{or?.allowance}</td>
                        <td className="p-8 border-2">{or?.gross_pay}</td>
                        <td className="p-8 border-2">{or?.ordinary_time}</td>
                        <td className="p-8 border-2">{or?.recuperated_hour}</td>
                        <td className="p-8 border-2">{or?.maternity_leave}</td>
                        <td className="p-8 border-2">{or?.holiday}</td>
                        <td className="p-8 border-2">{or?.sick_leave}</td>
                        <td className="p-8 border-2">{or?.overtime}</td>
                        <td className="p-8 border-2">{or?.bonus}</td>
                        <td className="p-8 border-2">{or?.double_overtime}</td>
                      </tr>
                    ))}
                  </table>
                </section>
              ) : (
                <section>
                  <p className="text-xl text-center font-semibold mt-24">
                    Termination Of Employee {terminationLetter?.contacted_name}
                  </p>
                  <p className="font-semibold mt-24">
                    Date: {terminationLetter?.date}
                  </p>
                  <p className="font-semibold mt-12">Dear Sir/Madam,</p>
                  <p className="mt-24">
                    This letter constitutes as notification of the termination
                    Paul Jonson effective as of the {terminationLetter?.date}
                  </p>
                  <p className="mt-24">
                    This termination notification is in accordance with the
                    minimum notice period outlined within our agreement.
                  </p>
                  <p className="mt-24">
                    Unless explicitly stated otherwise or otherwise agreed in
                    writing, each party has a duty to fulfil all of their
                    outstanding obligations prior to termination.
                  </p>
                  <p className="mt-24">
                    Please confirm receipt of this letter by way of reply. If
                    you have any questions, do get in touch. I can be contacted
                    by email
                    {terminationLetter?.contacted_email}
                  </p>
                  <p className="mt-24">
                    Thank you in advance for your cooperation.
                  </p>
                  <p className="font-semibold mt-24">Kind Regards,</p>
                  <p className="font-semibold mt-12">
                    {terminationLetter?.contacted_email}
                  </p>
                </section>
              )}
            </>
          )}
        </>
      )}
    </Card>
  );
}

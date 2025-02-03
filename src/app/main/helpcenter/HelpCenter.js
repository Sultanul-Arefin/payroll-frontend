import React, { useEffect, useState } from "react";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import YouTubeIcon from "@mui/icons-material/YouTube";
import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function HelpCenter() {
  const [data, setData] = useState([]);
  const [modules, setModules] = useState([]);
  const [loader, setLoader] = useState(false);
  //get modules
  useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/help-article-category`,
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
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }
        setData(jsonData.data);
        setLoader(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  return (
    <section className="p-24 m-24">
      <div className="flex items-center gap-2">
        <h2 className="text-xl font-bold">Help Center</h2>

        {/* <Button
          variant="text"
          component={Link}
          target="_blank"
          to={"https://youtu.be/uGVQOkJ30JE?si=mO79b-TCdciBUDHH"}
        >
          <YouTubeIcon color="error" />
        </Button> */}
      </div>
      <div className="grid grid-cols-2 mt-16 gap-8 sm:grid-cols-3">
        <div className="p-16 flex flex-col justify-center items-center gap-8 shadow bg-white rounded-xl">
          <CallIcon style={{ fontSize: "40px" }} />
          <p>Call Us</p>
          <p>Skype: bfin.ltd</p>
          {/* <p>+234 803 624 0116</p> */}
        </div>
        <div className="p-16 flex flex-col justify-center items-center gap-8 shadow bg-white rounded-xl">
          <EmailIcon style={{ fontSize: "40px" }} />
          <p>Email Us</p>
          <p>finbco@gmail.com</p>
          {/* <p>support@staffmatters.ng</p> */}
        </div>
        <div className="p-16 flex flex-col justify-center items-center gap-8 shadow bg-white rounded-xl">
          <YouTubeIcon style={{ fontSize: "40px" }} color="error" />
          <p>Browse Video Tutorials</p>
          {/* unayhr, omada video */}
          <Button
            component={Link}
            to={`https://youtu.be/uGVQOkJ30JE?si=mO79b-TCdciBUDHH`}
            target="_blank"
            variant="contained"
            color="secondary"
            size="small"
          >
            View
          </Button>

          {/* staff matters video  */}
          {/* <Button
            component={Link}
            to={`https://youtube.com/playlist?list=PLF-ORj4TJbAOGvrJd7xQfFc-bzTAk9mNz&si=EectM--vpi_SZEoW`}
            target="_blank"
            variant="contained"
            color="secondary"
            size="small"
          >
            View
          </Button> */}
        </div>
      </div>

      {loader ? (
        <Loader />
      ) : (
        <div className="sm:flex gap-16 mt-24">
          <TableContainer component={Paper} className="sm:w-1/2">
            <Table aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white"> Modules</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data?.map((c) => (
                  <TableRow
                    key={c.id}
                    className={`border-b-2 ${
                      modules[0]?.article_category_id === c.id &&
                      "bg-navy text-white"
                    }`}
                    onClick={() => setModules(c.help_article)}
                  >
                    <TableCell
                      component="th"
                      scope="row"
                      className={`${
                        modules[0]?.article_category_id === c.id && "text-white"
                      }`}
                    >
                      {c?.category_name}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TableContainer component={Paper} className="sm:w-1/2">
            <Table aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white">
                    {" "}
                    Articles by Modules
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {modules?.map((c) => (
                  <TableRow key={c.id} className="border-b-2">
                    <TableCell component="th" scope="row">
                      <Link
                        className="no-underline text-black"
                        to={`/help_article_details/${c?.id}`}
                      >
                        {c?.title}
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      )}
    </section>
  );
}

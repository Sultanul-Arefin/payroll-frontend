import { styled } from "@mui/material/styles";
import { useContext } from "react";
import { AuthContext } from "src/app/context/AuthProvider";

const Root = styled("div")(({ theme }) => ({
  "& > .logo-icon": {
    transition: theme.transitions.create(["width", "height"], {
      duration: theme.transitions.duration.shortest,
      easing: theme.transitions.easing.easeInOut,
    }),
  },
  "& > .badge": {
    transition: theme.transitions.create("opacity", {
      duration: theme.transitions.duration.shortest,
      easing: theme.transitions.easing.easeInOut,
    }),
  },
}));

function Logo() {
  const {companyInfo} = useContext(AuthContext);
  return (
    <Root>
      <div className="flex items-center">
        <img
          className="logo-icon w-32 h-32"
          src="https://bfin.technology/wp-content/uploads/2022/12/cropped-favicon-1-180x180.png"
          alt="logo"
        />
        <span className="react-text text-24 ml-10">
          <strong>{companyInfo?.company_name.slice(0,6)}...</strong>
        </span>
      </div>
    </Root>
  );
}

export default Logo;

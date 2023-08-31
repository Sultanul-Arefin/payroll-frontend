import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Popover from "@mui/material/Popover";
import PopupState, { bindTrigger, bindPopover } from "material-ui-popup-state";
import ukflag from "../../../images/UK_flag.png";
import spainflag from "../../../images/Spain_flag.png";
export default function TranslationButtons() {
  const [lang, setLang] = useState("en");
  const [flag, setFlag] = useState(ukflag);
  const { i18n } = useTranslation();

  const handleLanguageChange = (language, flag, popupState) => {
    i18n.changeLanguage(language);
    setLang(language);
    setFlag(flag);
    popupState.close();
  };
  return (
    <div>
      <PopupState variant="popover" popupId="demo-popup-popover">
        {(popupState) => (
          <div>
            <Button {...bindTrigger(popupState)} className="flex items-center gap-4">
              <img src={flag} className="h-[15px] w-[30px]" />
              <span className="uppercase">{lang}</span>
            </Button>
            <Popover
              {...bindPopover(popupState)}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "center",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "center",
              }}
            >
              <Typography sx={{ p: 2 }}>
                <div className="flex flex-col gap-6 justify-start items-start">
                  <button
                    onClick={() => handleLanguageChange("en",ukflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={ukflag} className="h-[15px] w-[30px]" />
                    <span>English</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("es",spainflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={spainflag} className="h-[15px] w-[30px]" />
                    <span>Spain</span>
                  </button>
                </div>
              </Typography>
            </Popover>
          </div>
        )}
      </PopupState>
    </div>
  );
}

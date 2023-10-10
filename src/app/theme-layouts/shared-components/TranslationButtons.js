import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Popover from "@mui/material/Popover";
import PopupState, { bindTrigger, bindPopover } from "material-ui-popup-state";
import ukflag from "../../../images/UK_flag.png";
import spainflag from "../../../images/Spain_flag.png";
import franceflag from "../../../images/Flag_of_France.png";
import germanflag from "../../../images/bandeira-germany-flag.png";
import swedenflag from "../../../images/Flag_of_Sweden.svg.png";
import portugalflag from "../../../images/Flag_of_Portugal.svg.png";
import arabicflag from "../../../images/Flag_of_Saudi_Arabia.svg.png";
import denmarkflag from "../../../images/Flag_of_Denmark.svg.png";
import australiaflag from "../../../images/australia.png";
import norwayflag from "../../../images/Flag_of_Norway.png";
import russiaflag from "../../../images/Flag_of_Russia.svg.png";
import japanflag from "../../../images/Japan_flag.png";
import chinaflag from "../../../images/Flag_of_China.png";
import italyflag from "../../../images/Flag_of_Italy.png";
import turkeyflag from "../../../images/Flag_of_Turkey.png";
import indiaflag from "../../../images/Flag_of_India.png";
import urdoflag from "../../../images/Pakistan_flag.png";
import bangladeshflag from "../../../images/Flag_of_Bangladesh.svg.png";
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
                    <span>Eng</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("es",spainflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={spainflag} className="h-[15px] w-[30px]" />
                    <span>Spa</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("fr",franceflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={franceflag} className="h-[15px] w-[30px]" />
                    <span>Fra</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("ge",germanflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={germanflag} className="h-[15px] w-[30px]" />
                    <span>Ger</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("sw",swedenflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={swedenflag} className="h-[15px] w-[30px]" />
                    <span>Swe</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("po",portugalflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={portugalflag} className="h-[15px] w-[30px]" />
                    <span>Por</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("ar",arabicflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={arabicflag} className="h-[15px] w-[30px]" />
                    <span>Ara</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("de",denmarkflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={denmarkflag} className="h-[15px] w-[30px]" />
                    <span>Den</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("au",australiaflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={australiaflag} className="h-[15px] w-[30px]" />
                    <span>Aus</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("no",norwayflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={norwayflag} className="h-[15px] w-[30px]" />
                    <span>Nor</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("ru",russiaflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={russiaflag} className="h-[15px] w-[30px]" />
                    <span>Rus</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("ja",japanflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={japanflag} className="h-[15px] w-[30px]" />
                    <span>Jap</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("ch",chinaflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={chinaflag} className="h-[15px] w-[30px]" />
                    <span>Chi</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("it",italyflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={italyflag} className="h-[15px] w-[30px]" />
                    <span>Ita</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("tu",turkeyflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={turkeyflag} className="h-[15px] w-[30px]" />
                    <span>Tur</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("in",indiaflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={indiaflag} className="h-[15px] w-[30px]" />
                    <span>Ind</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("ur",urdoflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={urdoflag} className="h-[15px] w-[30px]" />
                    <span>Urd</span>
                  </button>
                  <button
                    onClick={() => handleLanguageChange("bn",bangladeshflag, popupState)}
                    className="flex items-center gap-4"
                  >
                    <img src={bangladeshflag} className="h-[15px] w-[30px]" />
                    <span>Ban</span>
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

import "./App.css";

import { createTheme, ThemeProvider } from "@mui/material";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import moment from "moment";
import { useTranslation } from "react-i18next";
import "moment/locale/ar";
import "moment/locale/en-gb";
import { useEffect, useState } from "react";
const theme = createTheme({
  typography: {
    fontFamily: "IBM",
  },
});

function App() {
  const { t, i18n } = useTranslation();
  const [Temp, SetTemp] = useState(null);
  const [date, SetDate] = useState("");
  const [locale, Setlocale] = useState("ar");

  function HandleClickedLang() {
    const newLang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(newLang);
  }
  const directions = i18n.language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    moment.locale(i18n.language);

    SetDate(moment().format("LLLL"));
  }, [i18n.language]);

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get(
        "https://api.open-meteo.com/v1/forecast?latitude=31.20&longitude=29.92&current=temperature_2m,weather_code",
        {
          signal: controller.signal,
        },
      )
      .then((response) => {
        SetTemp(Math.round(response.data.current.temperature_2m));
      })
      .catch((error) => {
        if (error.name !== "CanceledError") {
          console.error(error);
        }
      });
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm" sx={{ position: "relative" }} dir={directions}>
          <Button
            onClick={HandleClickedLang}
            sx={{
              position: "absolute",
              bottom: "190px",
              left: "30px",
              bgcolor: "purple",
              color: "white",
              "&:hover": {
                bgcolor: "#6a1b9a",
              },
            }}
          >
            {i18n.language === "en" ? "العربية" : "English"}{" "}
          </Button>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "100vh",
            }}
          >
            <Card
              sx={{
                backgroundColor: "purple",
                color: "white",
                p: 4,
                borderRadius: 3,
                boxShadow: "0px 0px 50px rgba(0,0,0,0.3)",
                width: "100%",
              }}
            >
              <div
                dir={directions}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography variant="h2">{t("Egypt")}</Typography>

                <Typography variant="h6">{date}</Typography>
              </div>

              <hr />

              <div
                dir={directions}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "20px",
                }}
              >
                <div>
                  <Typography variant="h1">
                    {Temp !== null ? `${Temp}°` : "..."}
                  </Typography>

                  <Typography variant="h6">{t("lightRain")}</Typography>

                  <div
                    style={{
                      display: "flex",
                      gap: "20px",
                      marginTop: "10px",
                    }}
                  >
                    <Typography variant="body1">
                      {t("Min")} : {t("NotAvilabe_Now")}
                    </Typography>

                    <Typography variant="body1">
                      {t("Max")} : {t("NotAvilabe_Now")}
                    </Typography>
                  </div>
                </div>

                <CloudIcon
                  sx={{
                    fontSize: 150,
                  }}
                />
              </div>
            </Card>
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;

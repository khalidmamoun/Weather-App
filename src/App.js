import "./App.css";

// MUI core components and theming
import { createTheme, ThemeProvider } from "@mui/material";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";

// MUI icons
import CloudIcon from "@mui/icons-material/Cloud";

// External libraries
import axios from "axios";
import moment from "moment";

// Internationalization (i18n)
import { useTranslation } from "react-i18next";
import "moment/locale/ar";
import "moment/locale/en-gb";

// React hooks
import { useEffect, useState } from "react";

/**
 * Custom MUI theme configuration
 * Defines global typography settings for the app
 */
const theme = createTheme({
  typography: {
    fontFamily: "IBM",
  },
});

function App() {
  /**
   * Translation hook:
   * - t: function to translate keys
   * - i18n: language controller
   */
  const { t, i18n } = useTranslation();

  /**
   * State for temperature data from API
   */
  const [Temp, SetTemp] = useState(null);

  /**
   * State for formatted current date/time
   */
  const [date, SetDate] = useState("");

  /**
   * Language state (not heavily used but kept for potential extension)
   */
  const [locale, Setlocale] = useState("ar");

  /**
   * Handle language toggle between Arabic and English
   */
  function HandleClickedLang() {
    const newLang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(newLang);
  }

  /**
   * UI direction based on current language (RTL / LTR)
   */
  const directions = i18n.language === "ar" ? "rtl" : "ltr";

  /**
   * Effect: update moment locale and refresh formatted date
   * Runs whenever language changes
   */
  useEffect(() => {
    moment.locale(i18n.language);
    SetDate(moment().format("LLLL"));
  }, [i18n.language]);

  /**
   * Effect: fetch weather data from Open-Meteo API
   * Runs once on component mount
   * Uses AbortController to avoid memory leaks
   */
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
        // Round temperature before setting state
        SetTemp(Math.round(response.data.current.temperature_2m));
      })
      .catch((error) => {
        // Ignore request cancellation errors
        if (error.name !== "CanceledError") {
          console.error(error);
        }
      });

    // Cleanup function (optional improvement for AbortController)
    return () => controller.abort();
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        {/* Main layout container with dynamic text direction */}
        <Container maxWidth="sm" sx={{ position: "relative" }} dir={directions}>
          {/* Language switch button */}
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
            {i18n.language === "en" ? "العربية" : "English"}
          </Button>

          {/* Centered weather card layout */}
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
              {/* Header section: City + Date */}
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

              {/* Weather main section */}
              <div
                dir={directions}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "20px",
                }}
              >
                {/* Temperature and details */}
                <div>
                  <Typography variant="h1">
                    {Temp !== null ? `${Temp}°` : "..."}
                  </Typography>

                  <Typography variant="h6">{t("lightRain")}</Typography>

                  {/* Min / Max temperature placeholders */}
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

                {/* Weather icon */}
                <CloudIcon sx={{ fontSize: 150 }} />
              </div>
            </Card>
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;

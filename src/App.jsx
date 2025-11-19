import Weather from "./components/Weather";
import cloudBackground from "./assets/cloud.avif";
const App = () => {
  return (
    <div
      className="app"
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundImage: `url(${cloudBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          margin: "20px 0",
          color: "#0078ff",
          fontFamily: "Poppins, sans-serif",
          fontWeight: "700",
        }}
      >
        WeatherNow by Team
      </h1>

      <Weather />

      {/* Team members box */}
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          right: "20px",
          backgroundColor: "rgba(255,255,255,0.9)",
          padding: "12px 18px",
          borderRadius: "10px",
          boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
          fontSize: "14px",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        <p style={{ fontWeight: "600", marginBottom: "8px" }}>Team Members:</p>
        <p style={{ margin: "0" }}>Victor Felix O</p>
        <p style={{ margin: "0" }}>Uzoma Gloria I</p>
        <p style={{ margin: "0" }}>Julius Olawale N</p>
        <p style={{ margin: "0" }}>Avoseh Margaret S</p>
        <p style={{ margin: "0" }}>DADA JOSHUA O</p>
      </div>
    </div>
  );
};

export default App;

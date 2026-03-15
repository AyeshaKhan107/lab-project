import Hero from "./components/Hero";
import Services from "./components/Services";

import Navbar from "./components/Navbar";
import License from"./components/License";
// import Facilities from "./components/Facilities";

// import Welcome from "./components/Welcome";
import Contact  from "./components/Contact";
import Time from "./components/Time";
// import OurFeatures from "./components/OurFeatures";
// import Appointment from "./components/Appointment";
// import Footer from "./components/Footer";


export default function Home() {
  return (
    <div style={{ marginTop: 70 }}>
      

      <Navbar />
      <Hero />
      <Time />
      <Services />
      <License />
      {/* <OurFeatures /> */}
      <Contact />
      {/* <Footer /> */}
     {/* <Appointment /> */}
      

    
    </div>
  );
}

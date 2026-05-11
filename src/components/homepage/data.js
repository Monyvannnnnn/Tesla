import modelYMobile from "../../assets/images/homepage/Homepage-Card-Model-Y-Mobile-US-v2.jpg";
import modelYDesktop from "../../assets/images/homepage/Homepage-Card-Model-Y-Desktop-US-v2.jpg";
import model3Mobile from "../../assets/images/homepage/Homepage-Card-Model-3-Mobile-US-v2.jpg";
import model3Desktop from "../../assets/images/homepage/Homepage-Card-Model-3-Desktop-US-v2.jpg";
import cybertruckMobile from "../../assets/images/homepage/Homepage-Card-Cybertruck-Mobile-US-v3.jpg";
import cybertruckDesktop from "../../assets/images/homepage/Homepage-Card-Cybertruck-Desktop-US-v3.jpg";
import cybertruckLogo from "../../assets/images/homepage/cybertruck-640w.webp";
import modelXMobile from "../../assets/images/homepage/Homepage-Card-Model-X-New-Mobile-US-v4.jpg";
import modelXDesktop from "../../assets/images/homepage/Homepage-Card-Model-X-New-Desktop-US-v4.jpg";
import modelSMobile from "../../assets/images/homepage/Homepage-Card-Model-S-Mobile-US-v3.jpg";
import modelSDesktop from "../../assets/images/homepage/Homepage-Card-Model-S-Desktop-US-v3.jpg";
import solarPanelsMobile from "../../assets/images/homepage/Homepage-Card-Solar-Panels-Mobile-v2.jpg";
import solarPanelsDesktop from "../../assets/images/homepage/Homepage-Card-Solar-Panels-Desktop-v2.jpg";
import powerwallMobile from "../../assets/images/homepage/Homepage-Card-Powerwall-Mobile.png";
import powerwallDesktop from "../../assets/images/homepage/Homepage-Card-Powerwall-Desktop.png";
import megapackMobile from "../../assets/images/homepage/Homepage-Card-Megapack-Mobile-v2.jpg";
import megapackDesktop from "../../assets/images/homepage/Homepage-Card-Megapack-Desktop-v2.jpg";
import solarRoofTablet from "../../assets/images/homepage/Homepage-Card-Solar-Roof-Tablet.png";
import solarRoofDesktop from "../../assets/images/homepage/Homepage-Card-Solar-Roof-Desktop.png";
import featuresMobile from "../../assets/images/homepage/Homepage-Features-Mobile.png";
import featuresDesktop from "../../assets/images/homepage/Homepage-Features-Desktop.png";

const carModel = [
  {
    title: "Midsize SUV",
    imageMobile: modelYMobile,
    imageDesktop: modelYDesktop,
    name: "Model Y",
    description: "As Low as 0% APR Available",
  },
  {
    title: "Sport Sedan",
    imageMobile: model3Mobile,
    imageDesktop: model3Desktop,
    name: "Model 3",
    description: "2.99% APR Available",
  },
  {
    title: "Utility Truck",
    imageMobile: cybertruckMobile,
    imageDesktop: cybertruckDesktop,
    cyberLogo: cybertruckLogo,
    description: "3.99% APR Available",
  },
  {
    title: "Luxury SUV",
    imageMobile: modelXMobile,
    imageDesktop: modelXDesktop,
    name: "Model X",
    description: "3.99% APR Available",
  },
  {
    title: "Luxury Sedan",
    imageMobile: modelSMobile,
    imageDesktop: modelSDesktop,
    name: "Model S",
    description: "3.99% APR Available",
  },
];
export { carModel };

const powerSupplyData = [
  {
    imageMobile: solarPanelsMobile,
    imageDesktop: solarPanelsDesktop,
    name: "Solar Panels",
    description: "Power Your Home and Reduce Your Electricity Bill",
  },
  {
    imageMobile: powerwallMobile,
    imageDesktop: powerwallDesktop,
    name: "Powerwall",
    description: "Keep Your Lights On During Power Outages",
  },
  {
    imageMobile: megapackMobile,
    imageDesktop: megapackDesktop,
    name: "Megapack",
    description: "Massive Batteries for Massive Energy Support",
  },
  {
    imageMobile: solarRoofTablet,
    imageDesktop: solarRoofDesktop,
    name: "Solar Roof",
    description: "Generate Clean Energy With Your Roof",
  },
];
const selfDriving = [
  {
    imageMobile: featuresMobile,
    imageDesktop: featuresDesktop,
    name: "Features That Come Standard",
    description: "Generate Clean Energy With Your Roof",
  },
];
export { powerSupplyData, selfDriving };

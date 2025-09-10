import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
// import './Appcollage.css';
// import NavbarSchool from './assets/School Project/NavbarSchool';
import NavbarSchool from './Component/NavbarSchool'
import Hero from './Component/Hero'
import Programs from './Component/Program'
import Admission from './Component/Admission'
import Gallery from './Component/Gallery'
import Events from './Component/Event'
import Teachers from './Component/Teacher'
import SugAbout from './Component/SugAbout'
import SugFooter from './Component/SugFooter'
import SugContact from './Component/SugContact'
import Popup from './Popup'
// import Hero from './assets/School Project/Hero';
// import Programs from './assets/School Project/Program';
// import Admission from './assets/School Project/Admission';
// import Gallery from './assets/School Project/Gallery';
// import Events from './assets/School Project/Event';
import ChatWithUs from "./ChatWithUs"
// import Teachers from './assets/School Project/Teacher';
// import Popup from './PopUp';
import './App.css';
// import SugAbout from './assets/School Project/SugAbout';
// import SugFooter from './assets/School Project/SugFooter';
// import SugContact from './assets/School Project/SugContact';
import Principal from './Component/Principle'

function App() {
  return (
    <div className="school-website">
      {/* Floating decorations */}
      <div className="floating-balloon balloon-1">🎈</div>
      <div className="floating-balloon balloon-2">🎈</div>
      
      <NavbarSchool/>
      <ChatWithUs/>
      <Hero/>
      <SugAbout/>
      <Programs/>
      <Popup/>
      {/* <Teachers/> */}
      <Principal/>
      <Gallery/>
      <Events/>
      <Admission/>
      <SugContact/>
      <SugFooter/>
    </div>
  );
}

export default App;
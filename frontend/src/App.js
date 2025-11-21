import { DisplayCards } from "./components/card/DisplayCards";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { About } from "./components/about/About";
import { Information } from "./components/information/Information";
import { Photograph } from "./components/photograph/Photograph";
import { ModernInformation } from "./components/modern_information/ModernInformation";
import { Identification } from "./components/identification/Identification";
import './App.css';
import { Toxicity } from "./components/toxicity/Toxicity";
import { Glossary } from "./components/glossary/Glossary";
import { Search } from "./components/search/Search";
import { Faq } from "./components/faq/Faq";
import { ErrorComponent } from "./components/error/ErrorComponent";
import { GlobalStyles } from "@mui/material";
import brhltnFont from './fonts/brhltn.ttf';
import { Landing } from "./components/main/Landing";
import { Introduction } from "./components/introduction/Introduction";

 
function App() {

  return (
    <div className="App">
      <Router>
        <div className="sticky-top">
          {/* <DisplayCards /> */}
        
        </div>
        <Routes>
         <Route path="/" element={<Landing />} />
          <Route path="/introduction" element={<Introduction />}/>
        </Routes>
        {/* <Routes>
          <Route index element={<></>} />
          <Route path="/error" element={<ErrorComponent />} />
          <Route path="/about" element={<About />} />
          <Route path="/information" element={<Information />} />
          <Route path="/photograph" element={<Photograph />} />
          <Route path="/modern_information" element={<ModernInformation />} />
          <Route path="/identification" element={<Identification />} />
          <Route path="/toxicity" element={<Toxicity />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/search" element={<Search />} />
          <Route path="/faq" element={<Faq />} />
        </Routes> */}
      </Router>
    </div>
  );
}

export default App;

// function App() {
//   const location = useLocation();

//   // Check if the current route is not /error
//   const isNotErrorRoute = location.pathname !== '/error';

//   return (
//     <div className="App">
//       <GlobalStyles
//         styles={`
//           @font-face {
//             font-family: 'BarhaLatin';
//             src: url(${brhltnFont}) format('truetype');
//             font-weight: normal;
//             font-style: normal;
//           }
          
//           .custom-font {
//             font-family: 'BarhaLatin', sans-serif;
//             font-weight: normal; /* Explicitly set weight */
//             font-style: oblique; /* Oblique styling */
//           }
//         `}
//       />
//       {isNotErrorRoute && (
//         // <div className="sticky-top">
//         //   <DisplayCards />
//         // </div>
//         <div className="">
//           <DisplayCards />
//         </div>
//       )}
//       <Routes>
//         <Route path="/error" element={<ErrorComponent />} />
//         <Route path="/" element={<About />} />
//         <Route path="/information" element={<Information />} />
//         <Route path="/photograph" element={<Photograph />} />
//         <Route path="/modern_information" element={<ModernInformation />} />
//         <Route path="/identification" element={<Identification />} />
//         <Route path="/toxicity" element={<Toxicity />} />
//         <Route path="/glossary" element={<Glossary />} />
//         <Route path="/search" element={<Search />} />
//         <Route path="/faq" element={<Faq />} />
//         {/* Add this line at the end of your routes */}
//         <Route path="*" element={<Navigate to="/error" />} />
//       </Routes>
//     </div>
//   );
// }

// function MainApp() {
//   return (
//     <Router>
//       <Routes>
//         <Route
//           path="/*"
//           element={<App />}
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default MainApp;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Step1 from "../src/Pages/Step1/Step1";
import Step2 from "../src/Pages/Step2/Step2";
import Step3 from "../src/Pages/Step3/Step3";
import Step4 from "../src/Pages/Step4/Step4";
import Step5 from "../src/Pages/Step5/Step5";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Step1 />} />
                <Route path="/step2" element={<Step2 />} />
                <Route path="/step3" element={<Step3 />} />
                <Route path="/step4" element={<Step4 />} />
                <Route path="/step5" element={<Step5 />} />
            </Routes>
        </Router>
    );
}

export default App;
 
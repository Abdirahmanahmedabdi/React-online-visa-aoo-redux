import { BrowserRouter, Routes, Route } from "react-router-dom";
import VisaForm from "../features/visa/VisaForm";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import Review from "../pages/Review";
import Success from "../pages/Success";
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply" element={<VisaForm />} />
        <Route path="/review" element={<Review />} />
        <Route path="/success" element={<Success />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./DemoWebsiteComponent/Navbar/Navbar";
import BodyComponent from "./DemoWebsiteComponent/Body/BodyComponent.jsx";
import Footer from "./DemoWebsiteComponent/Footer/Footer";
import CreativeTranscript from "./DemoWebsiteComponent/DropDownOpt/National/CreativeComponent/CreativeTranscript.jsx";
import CareerEnhancement from "./DemoWebsiteComponent/DropDownOpt/National/Enhancement/CareerEnhancement.jsx";
import PriorityApplicant from "./DemoWebsiteComponent/DropDownOpt/National/PriorityApplications/PriorityApplicant.jsx";
import EnrollmentPlanner from "./DemoWebsiteComponent/DropDownOpt/National/Enrollment/EnrollmentPlanner.jsx";
import Contactus from "./DemoWebsiteComponent/Contact/Contactus.jsx";
import ReferralTransfer from "./DemoWebsiteComponent/DropDownOpt/Global/Referral/ReferralTransfer.jsx";
import EmploymentPathway from "./DemoWebsiteComponent/DropDownOpt/Global/Employment/EmploymentPathway.jsx";
import FeaturedProfile from "./DemoWebsiteComponent/DropDownOpt/Global/Feature/FeaturedProfile.jsx";
import CareerBooster from "./DemoWebsiteComponent/DropDownOpt/Global/Booster/CareerBooster.jsx";
import EducationVerification from "./DemoWebsiteComponent/DropDownOpt/Validation/Edu/EductionVerification.jsx";
import CurrentEmployement from "./DemoWebsiteComponent/DropDownOpt/Validation/CurrentEmp/CurrentEmployement.jsx";
import PreviousEmployement from "./DemoWebsiteComponent/DropDownOpt/Validation/PreEmp/PreviousEmployement.jsx";
import BackGroundVerification from "./DemoWebsiteComponent/DropDownOpt/Validation/bgv/backgroundVerification.jsx";
import InternationalJobs from "./DemoWebsiteComponent/DropDownOpt/Validation/IntlJobs/InternationalJobs.jsx";
import SocialMedia from "./DemoWebsiteComponent/DropDownOpt/BroadCast/SocialMedia/SocialMedia.jsx";
import LiveInterviewProgram from "./DemoWebsiteComponent/DropDownOpt/BroadCast/Interview/LiveInterview.jsx";
import ProfileDistribute from "./DemoWebsiteComponent/DropDownOpt/BroadCast/Profile/ProfileDistribute.jsx";
import Portfolio from "./DemoWebsiteComponent/DropDownOpt/BroadCast/Port/Portfolio.jsx";
import Appointment from "./DemoWebsiteComponent/DropDownOpt/BroadCast/HR/Appointment.jsx";
import ConsultantPrep from "./DemoWebsiteComponent/DropDownOpt/BroadCast/Prep/ConsultantPrep.jsx";
import DreamJob from "./DemoWebsiteComponent/DropDownOpt/Career/DreamJob/DreamJob.jsx";
import ConsultantAppointment from "./DemoWebsiteComponent/DropDownOpt/Career/Consultant/ConsultantAppointment.jsx";
import ProfileReplacement from "./DemoWebsiteComponent/DropDownOpt/Career/Profile/ProfileReplacement.jsx";
import Ai from "./DemoWebsiteComponent/DropDownOpt/Career/GPT/Ai.jsx";
import Gst from "./DemoWebsiteComponent/DropDownOpt/Career/Tax/Gst.jsx";
import Tds from "./DemoWebsiteComponent/DropDownOpt/Career/Tax/Tds.jsx";
import Reimbursement from "./DemoWebsiteComponent/DropDownOpt/Career/Tax/Reimbursement.jsx";
import Privacy from "./DemoWebsiteComponent/Footer/FooterComp/Privacy.jsx";
import Term from "./DemoWebsiteComponent/Footer/FooterComp/Term.jsx";
import Refund from "./DemoWebsiteComponent/Footer/FooterComp/Refund.jsx";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<BodyComponent />} />
        <Route path="/creative-transcription" element={<CreativeTranscript />} />
        <Route path="/enrollment-planner" element={<EnrollmentPlanner />} />
        <Route path="/priority-applicant" element={<PriorityApplicant />} />
        <Route path="/career-enhancement" element={<CareerEnhancement />} />
        <Route path="/contact-us" element={<Contactus />} />
        <Route path="/referral-transfer" element={<ReferralTransfer />} />
        <Route path="/employment-pathway" element={<EmploymentPathway />} />
        <Route path="/featured-profile" element={<FeaturedProfile />} />
        <Route path="/career-booster" element={<CareerBooster />} />
        <Route path="/education-verification" element={<EducationVerification />} />
        <Route path="/current-employment" element={<CurrentEmployement />} />
        <Route path="/previous-employment" element={<PreviousEmployement />} />
        <Route path="/background-verification" element={<BackGroundVerification />} />
        <Route path="/international-job" element={<InternationalJobs />} />
        <Route path="/social-media-profiling" element={<SocialMedia />} />
        <Route path="/live-interview-schedule" element={<LiveInterviewProgram />} />
        <Route path="/profile-distribution" element={<ProfileDistribute />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route  path='/appointment' element={<Appointment />} />
        <Route path='/consultant' element={<ConsultantPrep />} />
        <Route path='/dream-job' element={<DreamJob />} />
        <Route path='consultant-appointment' element={<ConsultantAppointment />} />
        <Route path='/profile-replacement' element={<ProfileReplacement />} />
        <Route path="/ai" element={<Ai />} />
        <Route path='/gst' element={<Gst />} />
        <Route path='/tds' element={<Tds />} />
        <Route path='/reimbursement' element={<Reimbursement />} />
        <Route path='/privacy' element={<Privacy />} />
        <Route path='/terms' element={<Term />} />
        <Route path='/refund' element={<Refund />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
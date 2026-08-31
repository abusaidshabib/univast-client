import Main from "../../Layouts/Main";
import Login from "../../Pages/Login/Login";
import Admission from "../../Pages/MainWebsite/AdmissionPage/Main/Admission";
import AdmissionForm from "../../Pages/MainWebsite/AdmissionPage/Sections/AdmissionForm/AdmissionForm";
import ApplyInfo from "../../Pages/MainWebsite/AdmissionPage/Sections/AdmissionForm/FormSections/ApplyInfo";
import EducationalInfo from "../../Pages/MainWebsite/AdmissionPage/Sections/AdmissionForm/FormSections/EducationalInfo";
import FamilyInfo from "../../Pages/MainWebsite/AdmissionPage/Sections/AdmissionForm/FormSections/FamilyInfo";
import OtherInfo from "../../Pages/MainWebsite/AdmissionPage/Sections/AdmissionForm/FormSections/OtherInfo";
import PersonalInfo from "../../Pages/MainWebsite/AdmissionPage/Sections/AdmissionForm/FormSections/PersonalInfo";
import Home from "../../Pages/MainWebsite/HomePage/Main/Home";
import LecturerApplicationForm from "../../Pages/MainWebsite/LecturerApplication/Main/LecturerApplicationForm";
import LecturerEducationalInfo from "../../Pages/MainWebsite/LecturerApplication/Sections/LecturerEducationalInfo";
import LecturerExperienceInfo from "../../Pages/MainWebsite/LecturerApplication/Sections/LecturerExperienceInfo";
import LecturerOtherInfo from "../../Pages/MainWebsite/LecturerApplication/Sections/LecturerOtherInfo";
import LecturerPersonalInfo from "../../Pages/MainWebsite/LecturerApplication/Sections/LecturerPersonalInfo";
import LecturerPublicationInfo from "../../Pages/MainWebsite/LecturerApplication/Sections/LecturerPublicationInfo";
import SingleNotice from "../../Pages/MainWebsite/SingleNotice/SingleNotice";
import TuitionFees from "../../Pages/MainWebsite/TuitionFees/Main/TuitionFees";
import ProgramsCatalog from "../../Pages/MainWebsite/Academics/ProgramsCatalog";
import SingleProgram from "../../Pages/MainWebsite/SingleProgram/Main/SingleProgram";
import AboutPage from "../../Pages/MainWebsite/About/Main/AboutPage";
import ResearchPage from "../../Pages/MainWebsite/Research/Main/ResearchPage";
import CampusPage from "../../Pages/MainWebsite/Campus/Main/CampusPage";
import ContactPage from "../../Pages/MainWebsite/Contact/Main/ContactPage";
import NoticesPage from "../../Pages/MainWebsite/Notices/Main/NoticesPage";

const MainWebsite = [
  {
    path: "/",
    element: <Main></Main>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/home",
        element: <Home></Home>,
      },
      {
        path: "/admission",
        element: <Admission></Admission>,
      },
      {
        path: "/tuition-fees",
        element: <TuitionFees />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/notice/:id",
        element: <SingleNotice />,
      },
      {
        path: "/notices",
        element: <NoticesPage />,
      },
      {
        path: "/academics",
        element: <ProgramsCatalog kind="all" />,
      },
      {
        path: "/bachelor",
        element: <ProgramsCatalog kind="bachelor" />,
      },
      {
        path: "/master",
        element: <ProgramsCatalog kind="master" />,
      },
      {
        path: "/mba",
        element: <ProgramsCatalog kind="mba" />,
      },
      {
        path: "/phd",
        element: <ProgramsCatalog kind="phd" />,
      },
      {
        path: "/programs/:programCode",
        element: <SingleProgram />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/research",
        element: <ResearchPage />,
      },
      {
        path: "/campus",
        element: <CampusPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
      {
        path: "/admission/online",
        element: <AdmissionForm></AdmissionForm>,
        children: [
          {
            path: "/admission/online",
            element: <ApplyInfo></ApplyInfo>,
          },
          {
            path: "/admission/online/general",
            element: <ApplyInfo></ApplyInfo>,
          },
          {
            path: "/admission/online/personal",
            element: <PersonalInfo></PersonalInfo>,
          },
          {
            path: "/admission/online/family",
            element: <FamilyInfo></FamilyInfo>,
          },
          {
            path: "/admission/online/educational",
            element: <EducationalInfo></EducationalInfo>,
          },
          {
            path: "/admission/online/others",
            element: <OtherInfo></OtherInfo>,
          },
        ],
      },
      {
        path: "/applyforlecturer/online",
        element: <LecturerApplicationForm></LecturerApplicationForm>,
        children: [
          {
            path: "/applyforlecturer/online",
            element: <LecturerPersonalInfo></LecturerPersonalInfo>,
          },
          {
            path: "/applyforlecturer/online/personal",
            element: <LecturerPersonalInfo></LecturerPersonalInfo>,
          },
          {
            path: "/applyforlecturer/online/educational",
            element: <LecturerEducationalInfo></LecturerEducationalInfo>,
          },
          {
            path: "/applyforlecturer/online/experiences",
            element: <LecturerExperienceInfo></LecturerExperienceInfo>,
          },
          {
            path: "/applyforlecturer/online/publications",
            element: <LecturerPublicationInfo></LecturerPublicationInfo>,
          },
          {
            path: "/applyforlecturer/online/others",
            element: <LecturerOtherInfo></LecturerOtherInfo>,
          },
        ],
      },
    ],
  },
];

export default MainWebsite;

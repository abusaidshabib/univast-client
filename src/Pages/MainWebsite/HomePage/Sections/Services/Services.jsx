import { Link } from "react-router-dom";
import image1 from "../../../../../assets/Home/section1.jpg";
import image2 from "../../../../../assets/Home/section2.jpg";
import image3 from "../../../../../assets/Home/section3.jpg";
import { useGetProgramsQuery } from "../../../../../features/programs/programApi";
import { useGetDepartmentsQuery } from "../../../../../features/department/department";

const Services = () => {
  const { data: programs } = useGetProgramsQuery();
  const { data: departments } = useGetDepartmentsQuery();
  const programCount = programs?.data?.length || 0;
  const departmentCount = departments?.data?.length || 0;

  return (
    <div className="services grid grid-cols-3 gap-20 text-primary-gray font-serif p-20 text-lg">
      <Link to="/academics" className="flex flex-col items-center gap-3 justify-center text-center">
        <div className="border-secondary-blue border-8 h-72">
          <img className="h-full" src={image1} alt="" />
        </div>
        <h3 className="text-xl font-extrabold font-sans uppercase">Programs</h3>
        <p>
          We offer {programCount || 38} undergraduate and graduate programs
          across {departmentCount || 26} departments. Our curriculum is designed
          to help students develop the skills required for 21st-century
          employment.
        </p>
      </Link>
      <Link to="/tuition-fees" className="flex flex-col items-center gap-3 justify-center text-center">
        <div className="border-secondary-blue border-8 h-72">
          <img className="h-full" src={image2} alt="" />
        </div>
        <h3 className="text-xl font-extrabold font-sans uppercase">
          Tuition Fees
        </h3>
        <p>
          We offer affordable tuition fees for students with the option to pay
          them in multiple installments to create convenience for students.
        </p>
      </Link>
      <Link to="/admission" className="flex flex-col items-center gap-3 justify-center text-center">
        <div className="border-secondary-blue border-8 h-72">
          <img className="h-full" src={image3} alt="" />
        </div>
        <h3 className="text-xl font-extrabold font-sans uppercase">
          Scholarship
        </h3>
        <p>
          We make sure all our students get the help they need to complete the
          degree. Scholarships are available with excellent academic results as
          well as for the students who are struggling financially.
        </p>
      </Link>
    </div>
  );
};

export default Services;

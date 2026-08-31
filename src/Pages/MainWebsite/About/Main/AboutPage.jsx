import UseTitle from "../../../../Hooks/UseTItle/UseTitle";
import { useGetStudentsQuery } from "../../../../features/student/studentApi";
import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";
import { useGetProgramsQuery } from "../../../../features/programs/programApi";
import { useGetDepartmentsQuery } from "../../../../features/department/department";
import About from "../../HomePage/Sections/About/About";
import FilledButton from "../../../../Components/Buttons/FilledButton";

const AboutPage = () => {
  UseTitle("About");
  const { data: students } = useGetStudentsQuery();
  const { data: teachers } = useGetTeachersQuery();
  const { data: programs } = useGetProgramsQuery();
  const { data: departments } = useGetDepartmentsQuery();

  const stats = [
    { label: "Students", value: students?.data?.length || 0 },
    { label: "Faculty", value: teachers?.data?.length || 0 },
    { label: "Programs", value: programs?.data?.length || 0 },
    { label: "Departments", value: departments?.data?.length || 0 },
  ];

  return (
    <div className="font-sans text-primary-gray">
      <About />
      <div className="px-20 pb-20">
        <div className="grid grid-cols-4 gap-6 pb-12">
          {stats.map((item) => (
            <div key={item.label} className="border border-gray-200 p-6 text-center">
              <p className="text-4xl font-extrabold text-secondary-blue">
                {item.value}
              </p>
              <p className="pt-2 uppercase tracking-wide">{item.label}</p>
            </div>
          ))}
        </div>
        <p className="text-lg font-serif leading-loose pb-10">
          UNIVAST is a private university focused on undergraduate and
          professional education in Bangladesh. Students learn with faculty who
          teach, advise, and run research groups across computer science,
          business, and related fields. Apply online, review tuition, or visit
          campus through the contact page.
        </p>
        <div className="flex gap-6">
          <FilledButton link="/academics" text="Academics" />
          <FilledButton link="/contact" text="Contact" />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

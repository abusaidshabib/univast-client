import UseTitle from "../../../../Hooks/UseTItle/UseTitle";
import FilledButton from "../../../../Components/Buttons/FilledButton";

const ContactPage = () => {
  UseTitle("Contact");
  return (
    <div className="p-20 font-sans text-primary-gray min-h-[calc(100vh-80px)]">
      <p className="text-6xl font-extrabold leading-relaxed pb-6">Contact</p>
      <p className="text-lg font-serif pb-12 max-w-3xl">
        Admissions, HR, and the registrar share this campus office. Use the
        details below or start an application online.
      </p>
      <div className="grid grid-cols-2 gap-12 text-lg">
        <div>
          <p className="text-2xl font-semibold pb-3">Campus</p>
          <p>UNIVAST University</p>
          <p>123 University Road, Dhaka, Bangladesh</p>
          <p className="pt-4">Phone: +880 1234 567 890</p>
          <p>
            Email:{" "}
            <a className="text-secondary-blue" href="mailto:univast@gmail.com">
              univast@gmail.com
            </a>
          </p>
        </div>
        <div>
          <p className="text-2xl font-semibold pb-3">Offices</p>
          <p>Admissions — student applications and tuition questions</p>
          <p>Human Resources — lecturer applications</p>
          <p>Registrar — enrolled students and transcripts</p>
          <div className="pt-8 flex flex-col gap-4 items-start">
            <FilledButton link="/admission/online/general" text="Apply as Student" />
            <FilledButton
              link="/applyforlecturer/online/personal"
              text="Apply as Lecturer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <div className="border-t-2 bg-secondary-blue border-primary-orange py-10 bg-background-500 px-20 grid grid-cols-4 gap-20 text-p-white font-sans">
      <div>
        <Link to="/" className="flex items-center cursor-pointer">
          <span className="text-primary-white cursor-pointer text-4xl font-bold pr-1">
            UNI
          </span>
          <span className="border-l-2 border-primary-orange pl-1">
            <span className="text-accent-blue cursor-pointer font-semibold text-lg leading-none">
              VAST
            </span>{" "}
            <br />
            <span className="text-primary-white cursor-pointer leading-none text-base">
              University
            </span>
          </span>
        </Link>
        <p className="pt-2 font-serif text-p-white text-base">
          UNIVAST University educates students for professional and academic
          careers through undergraduate programs, applied research, and a
          residential campus community.
        </p>
      </div>
      <div>
        <p className="text-xl uppercase font-semibold text-left">Programs</p>
        <ul className="list-none pt-3 text-base">
          <li className="hover:text-accent-blue">
            <Link to="/bachelor">- Bachelor</Link>
          </li>
          <li className="hover:text-accent-blue">
            <Link to="/master">- Master</Link>
          </li>
          <li className="hover:text-accent-blue">
            <Link to="/mba">- MBA</Link>
          </li>
          <li className="hover:text-accent-blue">
            <Link to="/phd">- PhD</Link>
          </li>
          <li className="hover:text-accent-blue">
            <Link to="/academics">- All programs</Link>
          </li>
        </ul>
      </div>
      <div>
        <p className="text-xl uppercase font-semibold text-left">Contact</p>
        <p className="text-base text-primary-white pt-3">
          123 University Road, Dhaka, Bangladesh
        </p>
        <p className="text-base text-primary-white">+880 1234 567 890</p>
        <p className="text-base text-primary-white">univast@gmail.com</p>
        <p className="pt-3">
          <Link className="underline" to="/contact">
            Contact page
          </Link>
        </p>
      </div>
      <div>
        <p className="text-xl uppercase font-semibold text-left">Main Pages</p>
        <ul className="list-none pt-3 text-base">
          <li className="hover:text-accent-blue">
            <Link to="/">- Home</Link>
          </li>
          <li className="hover:text-accent-blue">
            <Link to="/about">- About</Link>
          </li>
          <li className="hover:text-accent-blue">
            <Link to="/contact">- Contact</Link>
          </li>
          <li className="hover:text-accent-blue">
            <Link to="/tuition-fees">- Tuition Fees</Link>
          </li>
          <li className="hover:text-accent-blue">
            <Link to="/applyforlecturer/online/personal">- Become A Lecturer</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;

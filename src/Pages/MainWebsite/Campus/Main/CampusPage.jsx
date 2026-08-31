import UseTitle from "../../../../Hooks/UseTItle/UseTitle";
import CampusLife from "../../HomePage/Sections/CampusLife/CampusLife";
import WhatWeOffer from "../../HomePage/Sections/WhatWeOffer/WhatWeOffer";
import FilledButton from "../../../../Components/Buttons/FilledButton";

const CampusPage = () => {
  UseTitle("Campus");
  return (
    <div className="font-sans text-primary-gray">
      <div className="p-20 pb-0">
        <p className="text-6xl font-extrabold leading-relaxed">Campus Life</p>
        <p className="text-lg font-serif pt-4 max-w-3xl">
          Residence, transport, library, labs, and student clubs sit on one
          campus. Visit, apply, or read current notices from the links below.
        </p>
      </div>
      <WhatWeOffer />
      <CampusLife />
      <div className="px-20 pb-20 flex gap-6">
        <FilledButton link="/admission" text="Visit Admissions" />
        <FilledButton link="/contact" text="Contact Campus" />
      </div>
    </div>
  );
};

export default CampusPage;

import TitleLayout from "../layout/TitleLayout";

interface HowToCardProps {
  image1: string;
  image2?: string; 
  stepNumber: string;
  description: string;
}

const HowToCard = ({
  image1,
  image2,
  stepNumber,
  description,
}: HowToCardProps) => {
  return (
    <div className="w-67.5 h-103.75 flex flex-col">
      <div className="flex items-center justify-center h-48 mb-4">
        <img
          src={image1}
          alt={`Step ${stepNumber} primary`}
          className="max-h-full object-contain"
        />
        {image2 && (
          <img
            src={image2}
            alt={`Step ${stepNumber} secondary`}
            className="max-h-full object-contain ml-2"
          />
        )}
      </div>

      <p className="text-center font-bold font-open-sans text-[22px] leading-7.25 text-[#252c3e] mt-1.75">
        {stepNumber}
      </p>

      <p className="mt-1.75 font-open-sans text-[14px] text-[#252c3e] leading-5.75 text-center">
        {description}
      </p>
    </div>
  );
};

const HowToSection = () => {
  const title = "HOW TO USE PRAGUE COOLPASS — FEW EASY STEPS";

  const steps = [
    {
      id: 1,
      image: "./images/decorative/PragueCard.png",
      stepNumber: "1",
      description:
        "Download free Prague CoolPass App to your smartphone and buy your CoolPass directly from the App or on our website.",
    },
    {
      id: 2,
      image: "./images/decorative/Step2.png",
      stepNumber: "2",
      description:
        "Activate your pass and enjoy visiting the best attractions of Prague.",
    },
  ];

  return (
    <section className="py-12">
      <TitleLayout title={title} />

 
      <div className="flex gap-8 justify-center flex-wrap mt-10 px-4">
        {steps.map((step) => (
          <HowToCard
            key={step.id}
            image1={step.image}
            stepNumber={step.stepNumber}
            description={step.description}
          />
        ))}
      </div>
    </section>
  );
};

export default HowToSection;

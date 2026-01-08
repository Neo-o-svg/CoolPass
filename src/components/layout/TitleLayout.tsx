interface TitleProps {
  title: string;
}

const TitleLayout = ({ title }: TitleProps) => {
  return (
    <h3
      className="
        text-[#252c3e] 
        font-bold 
        font-open-sans 
        uppercase 
        leading-[1.2]
        text-[18px] 
        mb-5 
        text-center 
        md:text-[20px] 
        md:mb-6 
        md:text-left
        lg:text-[22px] 
        lg:mb-7.5
        pl-2
      "
    >
      {title}
    </h3>
  );
};

export default TitleLayout;

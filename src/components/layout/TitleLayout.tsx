interface TitleProps {
  title: string;
}

const TitleLayout = ({ title }: TitleProps) => {
  return (
    <h3 className="text-[#252c3e] uppercase text-[22px] leading-[130%] font-bold font-open-sans mb-7.5">
      {title}
    </h3>
  );
};


export default TitleLayout;
import TitleLayout from "../layout/TitleLayout";
import TopAttractionsSlider from "../sliders/TopAttractionsSlider";

const TopAttrSection = () => {
  const title = "TOP PRAGUE ATTRACTIONS INCLUDED IN COOLPASS";
  return (
    <section className="mt-10">
      <TitleLayout title={title} />
      <TopAttractionsSlider />
    </section>
  );
};

export default TopAttrSection;

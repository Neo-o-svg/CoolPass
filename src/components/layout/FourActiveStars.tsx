const FourActiveStars = () => {
  return (
    <div className="flex  gap-1">
      {[...Array(4)].map((_, i) => (
        <img
          key={i}
          src="/images/icons/star-active.svg"
          className="w-5 h-5"
          alt="Star active"
        />
      ))}
      <img
        src="/images/icons/star-not-active.svg"
        className="w-5 h-5"
        alt="Star active"
      />
    </div>
  );
};

export default FourActiveStars;

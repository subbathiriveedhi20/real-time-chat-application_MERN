const StatsInfoCard = ({ info, label, values, color }) => {
  return (
    <div className={`p-4 rounded-xl shadow-md ${color}`}>
      <div className="flex items-center gap-3">
        <span className="text-xl">{info}</span>
        <div>
          <p className="text-sm font-medium">{label}</p>
          <p className="text-lg font-semibold">{values}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsInfoCard;

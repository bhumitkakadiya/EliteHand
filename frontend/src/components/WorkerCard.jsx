import { Link } from "react-router-dom";

const WorkerCard = ({ worker }) => {
  if (!worker) return null;

  const {
    _id = "1",
    name = "Unknown Worker",
    category = "General",
    rating = 0,
    price = 0,
    image = "https://ui-avatars.com/api/?name=Worker&background=random",
  } = worker;

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 p-4 flex flex-col sm:flex-row gap-5 hover:shadow-[0_12px_24px_-8px_rgba(79,70,229,0.08)] hover:-translate-y-1 hover:border-brand-200 transition-all duration-300">
      {/* Profile Image with subtle scale on hover */}
      <div className="w-full sm:w-28 h-40 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-slate-50 border border-slate-100 relative">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Details */}
      <div className="flex flex-col justify-between w-full">
        <div>
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-bold text-base md:text-lg text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1 leading-tight">{name}</h3>
            
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100 shrink-0">
              <span className="text-amber-500 text-xs">★</span>
              <span className="font-bold text-xs text-amber-700">{rating.toFixed(1)}</span>
            </div>
          </div>
          <span className="inline-block text-xs font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full mt-1.5">
            {category}
          </span>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Rate starting at</span>
            <span className="font-extrabold text-slate-900 text-base md:text-lg">₹{price}<span className="text-xs font-normal text-slate-400">/hr</span></span>
          </div>

          <div className="flex gap-2">
            <Link
              to={`/worker/${_id}`}
              className="px-3.5 py-2 text-xs font-bold text-brand-600 bg-brand-50 hover:bg-brand-100/80 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Details
            </Link>
            <Link
              to={`/booking?workerId=${_id}`}
              className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 rounded-xl shadow-sm hover:shadow-md hover:shadow-brand-500/10 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Book
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerCard;

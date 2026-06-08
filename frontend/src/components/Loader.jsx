import React from 'react';

const Loader = ({ fullScreen = false }) => {
  const spinner = (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative flex items-center justify-center">
        <div className="w-12 h-12 border-[3.5px] border-brand-100 border-t-brand-600 rounded-full animate-spin"></div>
        <div className="absolute w-5 h-5 bg-brand-500/10 rounded-full animate-ping"></div>
      </div>
      <div className="text-center">
        <p className="text-slate-700 font-extrabold text-sm tracking-widest uppercase animate-pulse">EliteHand</p>
        <p className="text-slate-400 font-medium text-xs mt-0.5">Fetching excellence...</p>
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-slate-50 z-50 flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return <div className="py-16 flex justify-center w-full">{spinner}</div>;
};

export default Loader;

import { useEffect, useRef } from "react";
import settting from "../assets/setting-4.svg";
import trend from "../assets/trend-up.svg";
import align from "../assets/align-bottom.svg";

export default function BudgetModal({ isOpen, onClose, buttonRef }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose, buttonRef]);

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="absolute top-full right-60 w-[300px] mt-2 bg-white rounded-xl shadow-lg border border-gray-200 max-w-md z-50"
    >
      <div className="bg-[#192a3e] p-8 flex justify-center">
        <div className="w-16 h-16 border-2 border-white rounded-lg flex flex-col items-center justify-center">
          <div className="w-8 h-4 border border-white rounded-sm mb-2 flex items-center justify-center">
            <div className="w-1 h-1 bg-white rounded-full"></div>
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        <div className="flex items-start gap-4">
          <div className="w-6 h-6 flex-shrink-0 mt-1">
            <img src={settting} alt="settings" className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-[#191919] mb-2">
              Set up annual budgets by account category
            </h3>
            <p className="text-xs text-[#606060]">
              Allocate funds across income and expense lines with full
              visibility.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-6 h-6 flex-shrink-0 mt-1">
            <img src={trend} alt="trend" className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-[#191919] mb-2">
              Track actuals vs budget in real time
            </h3>
            <p className="text-xs text-[#606060]">
              See how your community is performing against plan, month by month.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-6 h-6 flex-shrink-0 mt-1">
            <img src={align} alt="align" className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-[#191919] mb-2">
              Adjust figures and forecast with ease
            </h3>
            <p className="text-xs text-[#606060]">
              Edit amounts, apply percentage changes, or roll forward last
              year's data—all in one place.
            </p>
          </div>
        </div>

        <button className="w-full bg-[#191919] text-white py-3 rounded-full font-medium text-sm hover:bg-gray-800 transition-colors">
          Create Budget
        </button>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";

export default function CalendarModal({ isOpen, onClose, buttonRef }) {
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
      className="absolute top-full right-40 w-[350px] mt-2 bg-[#1a1a1a] rounded-xl shadow-lg border border-gray-700 z-50"
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-white text-sm">←</span>
            <span className="text-white font-medium">Calendar</span>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-300 text-lg"
          >
            ×
          </button>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-between mt-4">
          <button className="text-white hover:text-gray-300">←</button>
          <span className="text-white font-semibold">November 2023</span>
          <button className="text-white hover:text-gray-300">→</button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="p-4">
        {/* Days of Week */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          <div className="text-center text-xs text-gray-400 py-2">SUN</div>
          <div className="text-center text-xs text-gray-400 py-2">MON</div>
          <div className="text-center text-xs text-gray-400 py-2">TUE</div>
          <div className="text-center text-xs text-gray-400 py-2">WED</div>
          <div className="text-center text-xs text-gray-400 py-2">THURS</div>
          <div className="text-center text-xs text-gray-400 py-2">FRI</div>
          <div className="text-center text-xs text-gray-400 py-2">SAT</div>
        </div>

        {/* Calendar Dates */}
        <div className="grid grid-cols-7 gap-1">
          {/* Previous month dates */}
          <div className="text-center text-sm text-gray-500 py-2">29</div>
          <div className="text-center text-sm text-gray-500 py-2">30</div>
          <div className="text-center text-sm text-gray-500 py-2">31</div>

          {/* November dates */}
          <div className="text-center text-sm text-white py-2">1</div>
          <div className="text-center text-sm text-white py-2">2</div>
          <div className="text-center text-sm text-white py-2">3</div>
          <div className="text-center text-sm text-white py-2">4</div>
          <div className="text-center text-sm text-white py-2">5</div>
          <div className="text-center text-sm text-white py-2">6</div>
          <div className="text-center text-sm text-white py-2">7</div>
          <div className="text-center text-sm text-white py-2">8</div>
          <div className="text-center text-sm text-white py-2">9</div>
          <div className="text-center text-sm text-white py-2">10</div>
          <div className="text-center text-sm text-white py-2">11</div>
          <div className="text-center text-sm text-white py-2">12</div>
          <div className="text-center text-sm text-white py-2">13</div>
          <div className="text-center text-sm text-white py-2">14</div>
          <div className="text-center text-sm text-white py-2">15</div>
          <div className="text-center text-sm text-white py-2 bg-blue-500 rounded">
            16
          </div>
          <div className="text-center text-sm text-white py-2">17</div>
          <div className="text-center text-sm text-white py-2">18</div>
          <div className="text-center text-sm text-white py-2">19</div>
          <div className="text-center text-sm text-white py-2">20</div>
          <div className="text-center text-sm text-white py-2">21</div>
          <div className="text-center text-sm text-white py-2">22</div>
          <div className="text-center text-sm text-white py-2">23</div>
          <div className="text-center text-sm text-white py-2">24</div>
          <div className="text-center text-sm text-white py-2">25</div>
          <div className="text-center text-sm text-white py-2">26</div>
          <div className="text-center text-sm text-white py-2">27</div>
          <div className="text-center text-sm text-white py-2">28</div>
          <div className="text-center text-sm text-white py-2">29</div>
          <div className="text-center text-sm text-white py-2">30</div>

          {/* Next month dates */}
          <div className="text-center text-sm text-gray-500 py-2">1</div>
          <div className="text-center text-sm text-gray-500 py-2">2</div>
          <div className="text-center text-sm text-gray-500 py-2">3</div>
          <div className="text-center text-sm text-gray-500 py-2">4</div>
          <div className="text-center text-sm text-gray-500 py-2">5</div>
          <div className="text-center text-sm text-gray-500 py-2">6</div>
          <div className="text-center text-sm text-gray-500 py-2">7</div>
          <div className="text-center text-sm text-gray-500 py-2">8</div>
          <div className="text-center text-sm text-gray-500 py-2">9</div>
          <div className="text-center text-sm text-gray-500 py-2">10</div>
          <div className="text-center text-sm text-gray-500 py-2">11</div>
          <div className="text-center text-sm text-gray-500 py-2">12</div>
          <div className="text-center text-sm text-gray-500 py-2">13</div>
          <div className="text-center text-sm text-gray-500 py-2">14</div>
          <div className="text-center text-sm text-gray-500 py-2">15</div>
        </div>
      </div>
    </div>
  );
}

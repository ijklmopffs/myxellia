import logo from "../assets/logo.svg";
import budget from "../assets/Budgeting.svg";
import calender from "../assets/Calendar.svg";
import notification from "../assets/Notification.svg";
import Profile from "../assets/Profile.svg";
import message from "../assets/message-notif.svg";
import { useState, useRef } from "react";
import BudgetModal from "./BudgetModal";
import CalendarModal from "./CalendarModal";

export default function Navbar() {
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const budgetButtonRef = useRef(null);
  const calendarButtonRef = useRef(null);

  const handleBudgetClick = () => {
    setShowCalendarModal(false); // Close calendar modal
    setShowBudgetModal(!showBudgetModal);
  };

  const handleCalendarClick = () => {
    setShowBudgetModal(false); // Close budget modal
    setShowCalendarModal(!showCalendarModal);
  };

  return (
    <nav className="bg-[#191919] w-full p-6 relative">
      <div className="max-w-4/5 mx-auto flex justify-between items-center w-full">
        <img src={logo} alt="logo" />
        <div className="flex gap-8">
          <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-800 rounded-lg transition-colors cursor-pointer">
            <img src={notification} alt="notification" className="w-6 h-6" />
          </button>
          <button
            ref={budgetButtonRef}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-800 rounded-lg transition-colors cursor-pointer"
            onClick={handleBudgetClick}
          >
            <img src={budget} alt="budget" className="w-6 h-6" />
          </button>
          <button
            ref={calendarButtonRef}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-800 rounded-lg transition-colors cursor-pointer"
            onClick={handleCalendarClick}
          >
            <img src={calender} alt="calender" className="w-6 h-6" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-800 rounded-lg transition-colors cursor-pointer">
            <img src={message} alt="message" className="w-6 h-6" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-800 rounded-lg transition-colors cursor-pointer">
            <img src={Profile} alt="Profile" className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Budget Modal */}
      <BudgetModal
        isOpen={showBudgetModal}
        onClose={() => setShowBudgetModal(false)}
        buttonRef={budgetButtonRef}
      />

      {/* Calendar Modal */}
      <CalendarModal
        isOpen={showCalendarModal}
        onClose={() => setShowCalendarModal(false)}
        buttonRef={calendarButtonRef}
      />
    </nav>
  );
}

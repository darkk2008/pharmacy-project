import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FiNavigation } from "react-icons/fi";

function Regiondropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("Москва и область");

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-[#7894A4] flex gap-2 cursor-pointer items-center font-raleway font-medium"
      >
        <span className="text-[#2FD3AE]">
          <FiNavigation />
        </span>

        {selectedRegion}

        <span
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          <ChevronDown />
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 z-50 bg-white shadow-md rounded-md flex flex-col min-w-full py-2">
             
          <button
            onClick={() => {
              setSelectedRegion("Санкт-Петербург");
              setIsOpen(false);
            }}
            className="text-[#7894A4] cursor-pointer font-raleway font-medium flex gap-2 items-center px-3 py-2 hover:bg-gray-100"
          >
            <FiNavigation />
            Санкт-Петербург
          </button>


          <button
            onClick={() => {
              setSelectedRegion("Сибирская область");
              setIsOpen(false);
            }}
            className="text-[#7894A4] cursor-pointer font-raleway font-medium flex gap-2 items-center px-3 py-2 hover:bg-gray-100"
          >
            <FiNavigation />
            Сибирская область
          </button>

          <button
            onClick={() => {
              setSelectedRegion("Другое");
              setIsOpen(false);
            }}
            className="text-[#7894A4] cursor-pointer font-raleway font-medium flex gap-2 items-center px-3 py-2 hover:bg-gray-100"
          >
            <FiNavigation />
            Другое
          </button>
        </div>
      )}
    </div>
  );
}

export default Regiondropdown;
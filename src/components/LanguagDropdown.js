import React,{useState} from "react";
import { ChevronDown } from "lucide-react";
export const LanguageDropdown = ({ selectedLanguage, setLanguage }) => {
  // Only manages dropdown visibility now
  const [isOpen, setIsOpen] = useState(false);
  
  // Updated list of languages: English, Hindi, Maithili
  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'HI', name: 'हिन्दी' },
    { code: 'MA', name: 'मैथिली' },
  ];

  const handleSelectLanguage = (code) => {
    setLanguage(code); // Use the setter passed from App to update global state
    setIsOpen(false);
    console.log(`Language switched to: ${code}`);
  };

  return (
    <div className="relative inline-block text-left z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex justify-center items-center w-full px-3 py-2 text-sm font-medium text-amber-800 bg-amber-100 rounded-lg hover:bg-amber-200 transition duration-150"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {selectedLanguage}
        <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 origin-top-right bg-white border border-amber-200 divide-y divide-amber-100 rounded-lg shadow-xl" role="menu" aria-orientation="vertical" aria-labelledby="menu-button">
          <div className="py-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSelectLanguage(lang.code)}
                className={`block w-full text-left px-4 py-2 text-sm ${
                  selectedLanguage === lang.code
                    ? 'bg-green-50 text-green-700 font-semibold'
                    : 'text-amber-700 hover:bg-amber-50 hover:text-amber-900'
                }`}
                role="menuitem"
              >
                {lang.name} ({lang.code})
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

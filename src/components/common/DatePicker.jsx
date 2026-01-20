import { useState } from 'react';
import PropTypes from 'prop-types';

export default function DatePicker({ placeholder = 'Select date', onChange }) {
    const [selectedDate, setSelectedDate] = useState('');

    const handleChange = (e) => {
        const value = e.target.value;
        setSelectedDate(value);
        if (onChange) {
            onChange(value);
        }
    };

    return (
        <div className="relative w-full lg:max-w-sm">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg
                    className="w-4 h-4 text-gray-500"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z"
                    />
                </svg>
            </div>
            <input
                type="date"
                value={selectedDate}
                onChange={handleChange}
                className="block w-full pl-10 pr-3 py-2.5 bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-500"
                placeholder={placeholder}
            />
        </div>
    );
}

DatePicker.propTypes = {
    placeholder: PropTypes.string,
    onChange: PropTypes.func,
};

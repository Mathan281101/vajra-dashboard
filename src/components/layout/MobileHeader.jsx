import { Menu, X } from 'lucide-react';
import PropTypes from 'prop-types';

export default function MobileHeader({ onMenuToggle, isMenuOpen }) {
    return (
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-b-[#2D3748] bg-[#1B2535] px-4 md:hidden">
            <div className="flex items-center space-x-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2D3748]">
                    <span className="text-lg font-bold text-white">V</span>
                </div>
                <span className="text-lg font-bold text-white">Vajra</span>
            </div>
            <button
                onClick={onMenuToggle}
                aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
                className="cursor-pointer rounded-lg p-2 text-white hover:bg-[#2D3748] transition-colors"
            >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
        </header>
    );
}

MobileHeader.propTypes = {
    onMenuToggle: PropTypes.func.isRequired,
    isMenuOpen: PropTypes.bool.isRequired,
};

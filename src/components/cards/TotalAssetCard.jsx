import PropTypes from 'prop-types';

export default function TotalAssetCard({ count }) {
    return (
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-4 sm:p-6 rounded-xl shadow-lg">
            <p className="text-sm font-semibold mb-2">Total Asset</p>
            <h2 className="text-3xl sm:text-4xl font-bold">{count}</h2>
        </div>
    );
}

TotalAssetCard.propTypes = {
    count: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

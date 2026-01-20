import PropTypes from 'prop-types';

// Common prop type shapes
export const assetPropType = PropTypes.shape({
    name: PropTypes.string.isRequired,
    code: PropTypes.string.isRequired,
    startDate: PropTypes.string.isRequired,
    clearDate: PropTypes.string.isRequired,
});

export const departmentPropType = PropTypes.shape({
    name: PropTypes.string.isRequired,
    assets: PropTypes.arrayOf(assetPropType),
});

export const chartDataPropType = PropTypes.arrayOf(
    PropTypes.shape({
        name: PropTypes.string.isRequired,
        value: PropTypes.number,
        open: PropTypes.number,
        closed: PropTypes.number,
    })
);

export const sectionDataPropType = PropTypes.arrayOf(
    PropTypes.shape({
        label: PropTypes.string.isRequired,
        value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
        color: PropTypes.string,
    })
);

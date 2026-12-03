'use strict';

const tooltips = document.querySelectorAll('.tooltip');

tooltips.forEach((tooltip) => {
    tooltip.addEventListener('mouseover', onTooltipMouseOver);
    tooltip.addEventListener('mouseleave', onTooltipMouseLeave);
});

function onTooltipMouseOver(evt) {
    evt.currentTarget.classList.add('tooltip-animated');
}

function onTooltipMouseLeave(evt) {
    evt.currentTarget.classList.remove('tooltip-animated');
}

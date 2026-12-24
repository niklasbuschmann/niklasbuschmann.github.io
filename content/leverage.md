---
title: "Leveraging the S&P 500"
pubDate: 2022-04-01
categories: [Finance]
description: Backtesting leveraged returns of the S&P 500 for different leverage levels of the S&P 500 with monthly rebalancing, dividends and interest.
---
<style>
  #chart {margin-top: 1.5em; min-height: 500px;}
  #chart text {fill: currentColor;}
  #chart .apexcharts-legend {display: flex; flex-wrap: nowrap; align-items: flex-end; gap: .5em;}
  #chart .apexcharts-legend-series {flex: 1 1 0; min-width: 0; justify-content: center;}
  #chart .apexcharts-legend-text {white-space: pre-line; text-align: center; margin: 0; padding: 0;}
  #chart .apexcharts-legend-text::first-line {font-size: 14px; font-weight: 400;}
  #controls {display: grid; grid-template: auto auto / repeat(2, minmax(0, 1fr)); grid-auto-flow: column; column-gap: clamp(1.25rem, 5vw, 3.25rem);}
  #caption, #controls label {display: flex; justify-content: space-between; align-items: center;}
  #controls input {cursor: pointer; height: 2em;}
  #caption small, text, output {color: light-dark(#777, #bbb)!important;}
  #controls small input {vertical-align: top;}
</style>
<p>The chart shows the growth of $1 invested in the S&P 500 with dividends reinvested. With 2× leverage, every dollar of equity is matched by a borrowed dollar, and the ratio is restored each month. Leverage multiplies the return above the interest rate, but losses from volatility grow with its square, so doubling the leverage does not double the growth rate.</p>
<figure>
  <figcaption id="caption">
    <small id="period"></small>
    <label for="log"><small>Log scale <input type="checkbox" id="log" checked switch /></small></label>
  </figcaption>
  <div id="chart" aria-label="S&amp;P 500 growth of $1"></div>
  <hr>
  <div id="controls">
    <label for="leverage"><b>Leverage:</b> <output id="leverage-value" for="leverage">2.0×</output></label>
    <input id="leverage" type="range" min="0" max="5" step="0.1" value="2">
    <label for="history"><b>History:</b> <output id="history-value" for="history">100 years</output></label>
    <input id="history" type="range" min="12" max="1868" step="1" value="1200">
  </div>
  <hr>
  <blockquote>
    <p id="note"><b>Note</b>: This uses the 10yr US Treasury yield for interest calculation. Dividends are reinvested. <b>Source</b>: <a href="https://datahub.io/core/s-and-p-500">Robert Shiller / Datahub</a>.</p>
  </blockquote>
</figure>

<script src="/apexcharts.min.js"></script>
<script src="/sp-data.js"></script>
<script>
const $ = x => document.querySelector(x);

const formatter = y => y.toLocaleString('en-US', {style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: y < 100 ? 2 : 0});
const exact = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 0});

const row_list = data.rows.map((current, i) => current.concat(data.rows[i - 1] || data.rows[0]));
const rows = row_list.map(([price, dividend, rate, prev_price, prev_dividend, prev_rate], i) => ({
  x: Date.UTC(data.year, data.month - 1 + i, 1),
  growth: price / prev_price * (1 + prev_dividend / prev_price) ** (1 / 12) - 1,
  interest: rate / 1200
}));

const config = () => {
  const months = $('#history').valueAsNumber;
  const leverage = $('#leverage').valueAsNumber;
  const log = $('#log').checked;
  $('#leverage-value').value = `${leverage}×`;
  $('#history-value').value = `${(months / 12).toFixed(1)} years`;
  $('#period').textContent = new Intl.DateTimeFormat('en-US', {month: 'short', year: 'numeric', timeZone: 'UTC'}).formatRange(rows.at(-(months + 1)).x, rows.at(-1).x);
  return {log, leverage, months};
};

const growth = (periods, leverage, y = 1) => periods.map(({x, growth, interest}, i) => {
  y *= Math.max(0, 1 + leverage * growth - (leverage - 1) * interest);
  return {x, y};
});

const series = (periods, leverage) => [
  {name: `0× risk-free rate`, data: growth(periods, 0)},
  {name: `1× unleveraged`, data: growth(periods, 1)},
  {name: `${leverage}× monthly leveraged`, data: growth(periods, leverage)}
];

const options = ({months, leverage, log} = config()) => ({
  series: series(rows.slice(-(months + 1)), leverage),
  chart: {
    type: 'line',
    height: 500,
    animations: { enabled: false },
    zoom: { enabled: window.matchMedia('(pointer: fine)').matches },
    toolbar: { show: false }
  },
  colors: ["light-dark(#07f,#0af)", "light-dark(#187d74, #72c7b9)", "light-dark(#bc502e, #fb9973)"],
  stroke: {width: 2},
  xaxis: {type: 'datetime'},
  yaxis: {
    logarithmic: log,
    logBase: 10,
    decimalsInFloat: 0,
    forceNiceScale: true,
    tickAmount: 10,
    labels: {formatter, padding: 3}
  },
  tooltip: {x : {format: 'MMM yyyy'}},
  legend: {
    position: 'top',
    inverseOrder: true,
    labels: {useSeriesColors: true},
    fontFamily: 'inherit',
    fontSize: '18px',
    fontWeight: 700,
    horizontalAlign: 'center',
    itemMargin: {
      horizontal: 0,
      vertical: 0
    },
    offsetX: 0,
    offsetY: 0,
    markers: {size: 0},
    formatter: (name, opts) => `${name}:\n${exact.format(opts.w.globals.initialSeries[opts.seriesIndex].data.at(-1).y)}`
  },
  dataLabels: {enabled: false},
  grid: {strokeDashArray: 4, padding: {left: 0, right: 0}}
});

const chart = new ApexCharts($('#chart'), options());
chart.render().then(() => document.oninput = () => chart.updateOptions(options(), true, false, false));
</script>
<script type="module" src="https://cdn.jsdelivr.net/npm/input-switch-polyfill@1.12.0/input-switch-polyfill.js"></script>

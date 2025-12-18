// Chart Configuration And Data
const ctx = document.getElementById('myChart');

const data = {
  labels: ['3 july', '4 july', '5 july', '6 july', '7 july', '8 july', '8 july'],
  datasets: [{
    label: 'My First Dataset',
    data: [42, 62, 45, 50, 38, 44, 42, 68, 60, 66, 50, 48, 52],
    fill: true,
    borderColor: 'rgb(0, 192, 192)',
    tension: .5,
    color: '#36A2EB'
  }]
};

new Chart(ctx, {
  type: 'line',
  data
});
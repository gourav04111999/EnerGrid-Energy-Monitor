let history = Array(60).fill(0);
function updateClock() {
    document.getElementById('clock').textContent = new Date().toLocaleTimeString('en-US', { hour12: false});
}
function rand(min, max) {
    return Math.random() * (max - min) + min;
}
function simulate() {
    const solar = rand(2, 5);
    const wind = rand(0.5, 2);
    const battery = rand(0.2, 1.5);
    const total = solar + wind + battery;
    document.getElementById('kpi-output').textContent = total.toFixed(1);
    const solarPct = Math.round((solar / total) * 100);
    document.getElementById('bar-solar').style.width = solarPct + '%';
    const windPct = Math.round((wind / total) * 100);
    document.getElementById('bar-wind').style.width = windPct + '%';
    const batteryPct = Math.round((battery / total) * 100);
    document.getElementById('bar-batt').style.width = batteryPct + '%';
    history.push(total);
    if (history.length > 60) history.shift();
    drawChart();
}
function drawChart() {
    const canvas = document.getElementById('lineChart');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth - 48;
    const max = Math.max(...history, 1);
    const W = canvas.width, H = 200;
    ctx.clearRect(0, 0, W, H);
    const pts = history.map((v, i) => ({
        x: (i / 59) * W,
        y: H - 20 - ((v / max) * (H - 40))
    }));
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach((p, i) => {
        if (i === 0) return;
        const prev = pts[i - 1];
        const cpx = (prev.x + p.x) / 2;
        ctx.bezierCurveTo(cpx, prev.y, cpx, p.y, p.x, p.y);
    });
    ctx.strokeStyle = '#00e5a0';
    ctx.lineWidth = 2;
    ctx.stroke();
}
function drawGauge(pct) {
    const canvas = document.getElementById('gaugeCanvas');
    const ctx = canvas.getContext('2d');
    const cx = 100, cy = 100, r = 80;
    ctx.beginPath();
    ctx.ar(cx, cy, r, Math.PI, 2 * Math.PI);
    ctx.strokeStyle = '#1a2236';
    ctx.lineWidth = 14;
    ctx.stroke();
    const endAngle = Math.PI + (pct / 100) * Math.PI;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, endAngle);
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.fillStyle = '#00e5a0';
    ctx.font = 'bold 24px Orbitron';
    ctx.textAlign = 'center';
    ctx.fillText(pct + '%', cx, cy - 10);
}
setInterval(updateClock, 1000);
updateClock();
setInterval(simulate, 2000);
simulate();
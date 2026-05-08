const Stats = {
    data: { exp: 0, time: 0 },

    init() {
        const saved = localStorage.getItem('et_ultra_stats');
        if (saved) this.data = JSON.parse(saved);
        this.render();
        setInterval(() => {
            this.data.time++;
            this.updateTime();
        }, 1000);
    },

    update(val) {
        this.data.exp += val;
        localStorage.setItem('et_ultra_stats', JSON.stringify(this.data));
        this.render();
    },

    render() {
        const cont = document.getElementById('stats-container');
        if (cont) {
            cont.innerHTML = `
                <div class="glass-card stat-card">
                    <h4>Earned Experience</h4>
                    <div class="val">${this.data.exp} XP</div>
                </div>
                <div class="glass-card stat-card">
                    <h4>Current Level</h4>
                    <div class="val">${Math.floor(this.data.exp / 300) + 1}</div>
                </div>
            `;
        }
        document.getElementById('prog-type').innerText = this.data.exp > 500 ? "Senior Architect" : "Junior Developer";
        document.getElementById('attendance-box').innerHTML = '<div class="dot active"></div><div class="dot active"></div><div class="dot active"></div><div class="dot"></div>';
    },

    updateTime() {
        const h = Math.floor(this.data.time / 3600);
        const m = Math.floor((this.data.time % 3600) / 60);
        const s = this.data.time % 60;
        const el = document.getElementById('session-timer');
        if (el) el.innerText = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    }
};
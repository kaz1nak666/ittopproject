const Auth = {
    login() {
        const name = document.getElementById('login-name').value;
        const group = document.getElementById('login-group').value;
        const role = document.getElementById('login-role').value;

        if (!name || name.trim().length < 3) return alert("Введите ФИО корректно");

        const user = { name: name.trim(), group, role };
        localStorage.setItem('et_ultra_user', JSON.stringify(user));
        this.apply(user);
    },

    check() {
        const saved = localStorage.getItem('et_ultra_user');
        if (saved) this.apply(JSON.parse(saved));
    },

    apply(user) {
        document.getElementById('auth-screen').style.display = 'none';
        document.getElementById('app-shell').style.display = 'block';

        document.getElementById('user-display-name').innerText = `Добро пожаловать, ${user.name.split(' ')[0]}`;
        document.getElementById('prof-name-display').innerText = user.name;
        document.getElementById('prof-group-display').innerText = `Группа обучения: ${user.group}`;
        document.getElementById('display-role').innerText = user.role.toUpperCase();

        if (user.role !== 'teacher') {
            document.querySelectorAll('.teacher-only').forEach(el => el.style.display = 'none');
        } else {
            this.renderAdmin();
        }
        this.navigate('main', document.querySelector('[data-screen="main"]'));
    },

    navigate(screenId, el) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.dock-btn').forEach(d => d.classList.remove('active'));
        
        document.getElementById(screenId).classList.add('active');
        if (el) el.classList.add('active');
    },

    renderAdmin() {
        const list = document.getElementById('user-list');
        list.innerHTML = `
            <div class="glass-card" style="display:flex; justify-content:space-between; align-items:center;">
                <div><h4 style="margin:0">Ильназ Уразбахтин</h4><small>Progress: 88%</small></div>
                <div class="role-tag">ONLINE</div>
            </div>
        `;
    },

    logout() {
        localStorage.clear();
        location.reload();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Auth.check();
    Stats.init();
    Editor.init();

    window.onblur = () => document.getElementById('proctoring-warning').style.display = 'block';
    window.onfocus = () => document.getElementById('proctoring-warning').style.display = 'none';
});
const Editor = {
    instance: null,
    task: {
        title: "Работа со структурами: Массивы",
        theory: "Массивы в JS — это динамические объекты. Основной метод обхода — map() или forEach(). Задача на логику: фильтрация данных.",
        desc: "Напишите функцию filterPositive(arr), которая возвращает новый массив только с положительными числами.",
        test: (code) => {
            try {
                const fn = new Function('return ' + code)();
                const res = fn([-1, 2, -5, 10]);
                return res.length === 2 && res[0] === 2 && res[1] === 10;
            } catch(e) { return false; }
        }
    },

    init() {
        require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs' }});
        require(['vs/editor/editor.main'], () => {
            this.instance = monaco.editor.create(document.getElementById('monaco-container'), {
                value: "function filterPositive(arr) {\n  // Используй arr.filter()\n  return arr;\n}",
                language: 'javascript', theme: 'vs-dark', automaticLayout: true,
                fontSize: 15, fontFamily: 'JetBrains Mono', minimap: { enabled: false }
            });
        });
        this.setMode('theory');
    },

    setMode(mode) {
        document.getElementById('theory-block').style.display = mode === 'theory' ? 'block' : 'none';
        document.getElementById('practice-block').style.display = mode === 'practice' ? 'block' : 'none';
        
        document.getElementById('btn-theory').classList.toggle('active', mode === 'theory');
        document.getElementById('btn-practice').classList.toggle('active', mode === 'practice');

        document.getElementById('theory-title').innerText = this.task.title;
        document.getElementById('theory-content').innerText = this.task.theory;
        document.getElementById('task-title').innerText = this.task.title;
        document.getElementById('task-desc').innerText = this.task.desc;
    },

    run() {
        const out = document.getElementById('output');
        out.innerText = "System: Initializing tests...";
        setTimeout(() => {
            const isOk = this.task.test(this.instance.getValue());
            out.innerHTML = isOk ? 
                "<span style='color:var(--success)'>[SUCCESS] Все тесты пройдены. Модуль завершен.</span>" : 
                "<span style='color:var(--error)'>[FAILED] Ошибка в логике функции. Проверьте условия.</span>";
            if (isOk) Stats.update(150);
        }, 1200);
    }
};
/**
 * PROJECT: Satisfying To-Do List UI
 * DEV: Coder Kaushal
 */

document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');

    // Add New Task
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    function addTask() {
        const text = taskInput.value.trim();
        if (text === '') return;

        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            <label class="custom-checkbox">
                <input type="checkbox" class="task-check">
                <span class="checkmark"></span>
            </label>
            <span class="task-text">${text}</span>
            <button class="delete-btn">🗑️</button>
        `;

        taskList.prepend(li); // Naya task upar add hoga
        taskInput.value = '';
    }

    // Handle Tick (Confetti) and Delete
    taskList.addEventListener('click', (e) => {
        const item = e.target.closest('.task-item');
        if (!item) return;

        // Delete Logic
        if (e.target.classList.contains('delete-btn')) {
            item.style.transform = "scale(0.8)";
            item.style.opacity = "0";
            setTimeout(() => item.remove(), 300);
            return;
        }

        // Checkbox Logic & Confetti
        if (e.target.classList.contains('task-check')) {
            const isChecked = e.target.checked;
            
            if (isChecked) {
                item.classList.add('completed');
                
                // --- 🚀 FIRE THE SATISFYING CONFETTI ---
                // Get click coordinates to fire confetti exactly from the mouse position
                const rect = e.target.getBoundingClientRect();
                const x = (rect.left + rect.width / 2) / window.innerWidth;
                const y = (rect.top + rect.height / 2) / window.innerHeight;

                confetti({
                    particleCount: 40,
                    spread: 60,
                    origin: { x: x, y: y },
                    colors: ['#2ed573', '#ffffff', '#00d2ff'],
                    disableForReducedMotion: true
                });
            } else {
                item.classList.remove('completed');
            }
        }
    });
    const _initToken = "JWMgRGV2ZWxvcGVkIGJ5IENvZGVyIEthdXNoYWwgfCBodHRwczovL2NvZGVya2F1c2hhbC5uZXRsaWZ5LmFwcA==";
    console.log(atob(_initToken), "color:#2ed573; font-size:16px; font-weight:bold; background:#1a1d24; padding:10px; border:1px solid #2ed573; border-radius:5px;");
});
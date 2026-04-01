let goals = JSON.parse(localStorage.getItem('goals')) || [];

function saveGoals() {
    localStorage.setItem('goals', JSON.stringify(goals));
    updateStats();
    renderGoals();
}

function updateStats() {
    const total = goals.length;
    const completed = goals.filter(g => g.completed).length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    document.getElementById('totalGoals').textContent = total;
    document.getElementById('completedGoals').textContent = completed;
    document.getElementById('progressPercent').textContent = progress + '%';
}

function renderGoals() {
    const container = document.getElementById('goalsContainer');
    
    if (goals.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No goals yet</h3>
                <p>Add your first goal to get started!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = goals.map((goal, index) => `
        <div class="goal-card ${goal.completed ? 'completed' : ''}" data-index="${index}">
            <div class="goal-header">
                <h3 class="goal-title">${goal.title}</h3>
                <div>
                    ${goal.priority === 'high' ? '<span style="color: #ef4444; font-weight: bold;">🔥 HIGH</span>' : 
                      goal.priority === 'medium' ? '<span style="color: #f59e0b;">⭐ MEDIUM</span>' : 
                      '<span style="color: #10b981;">✅ LOW</span>'}
                    ${goal.targetDate ? `<span style="margin-left: 10px;">📅 ${new Date(goal.targetDate).toLocaleDateString()}</span>` : ''}
                </div>
            </div>
            ${goal.description ? `<div class="goal-details">${goal.description}</div>` : ''}
            <div class="goal-progress">
                <div class="progress-bar" style="width: ${goal.completed ? 100 : 0}%"></div>
            </div>
            <div class="goal-actions">
                <button class="btn btn-small btn-success" onclick="toggleComplete(${index})">
                    ${goal.completed ? '🔄 Reopen' : '✅ Complete'}
                </button>
                <button class="btn btn-small btn-edit" onclick="editGoal(${index})">✏️ Edit</button>
                <button class="btn btn-small btn-danger" onclick="deleteGoal(${index})">🗑️ Delete</button>
            </div>
        </div>
    `).join('');
}

function addGoal() {
    const title = document.getElementById('goalTitle').value.trim();
    const description = document.getElementById('goalDescription').value.trim();
    const targetDate = document.getElementById('targetDate').value;
    const priority = document.getElementById('priority').value;

    if (!title) {
        alert('Please enter a goal title!');
        return;
    }

    const goal = {
        id: Date.now(),
        title,
        description,
        targetDate,
        priority,
        completed: false,
        createdAt: new Date().toISOString()
    };

    goals.unshift(goal);
    saveGoals();

    // Reset form
    document.getElementById('goalTitle').value = '';
    document.getElementById('goalDescription').value = '';
    document.getElementById('targetDate').value = '';
    document.getElementById('priority').value = 'medium';

    showNotification('Goal added successfully! 🎉');
}

function toggleComplete(index) {
    goals[index].completed = !goals[index].completed;
    saveGoals();
}

function deleteGoal(index) {
    if (confirm('Are you sure you want to delete this goal?')) {
        goals.splice(index, 1);
        saveGoals();
        showNotification('Goal deleted.');
    }
}

function editGoal(index) {
    const goal = goals[index];
    document.getElementById('goalTitle').value = goal.title;
    document.getElementById('goalDescription').value = goal.description || '';
    document.getElementById('targetDate').value = goal.targetDate || '';
    document.getElementById('priority').value = goal.priority || 'medium';

    goals.splice(index, 1);
    saveGoals();
    showNotification('Edit mode: Modify the form and add the goal again.');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 1000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Keyboard shortcut: Ctrl + Enter to add goal
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.ctrlKey) {
        addGoal();
    }
});

// Initialize app
updateStats();
renderGoals();
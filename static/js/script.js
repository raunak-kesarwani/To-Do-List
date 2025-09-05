document.addEventListener('DOMContentLoaded', function () {
    // Add smooth fade-in animation for todo items
    const todoItems = document.querySelectorAll('.todo-item');
    todoItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.animation = `fadeIn 0.3s ease forwards ${index * 0.1}s`;
    });

    // Add hover effect for buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseover', function () {
            this.style.transform = 'scale(1.1)';
        });
        btn.addEventListener('mouseout', function () {
            this.style.transform = 'scale(1)';
        });
    });

    // Add delete confirmation
    const deleteButtons = document.querySelectorAll('.btn-delete');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            if (!confirm('Are you sure you want to delete this task?')) {
                e.preventDefault();
            }
        });
    });
});

// Add keyframe animation to stylesheet
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

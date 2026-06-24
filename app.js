document.addEventListener('DOMContentLoaded', () => {
    // Avatar Selection Logic
    const avatars = document.querySelectorAll('.avatar-option');
    avatars.forEach(avatar => {
        avatar.addEventListener('click', () => {
            avatars.forEach(a => a.classList.remove('selected'));
            avatar.classList.add('selected');
        });
    });

    // Interest Selection Logic
    const interests = document.querySelectorAll('.interest-pill');
    let selectedInterests = 0;
    
    interests.forEach(interest => {
        interest.addEventListener('click', () => {
            if (interest.classList.contains('selected')) {
                interest.classList.remove('selected');
                selectedInterests--;
            } else {
                if (selectedInterests < 3) {
                    interest.classList.add('selected');
                    selectedInterests++;
                } else {
                    // Optional: add a tiny shake animation to indicate max selection
                    interest.style.transform = 'translateX(5px)';
                    setTimeout(() => interest.style.transform = 'none', 100);
                }
            }
        });
    });

    // Dashboard XP Task Completion Logic
    const completeBtns = document.querySelectorAll('.btn-complete');
    const xpFill = document.querySelector('.xp-bar-fill');
    let currentXpPercent = 45;

    completeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const taskItem = e.target.closest('.task-item');
            if (taskItem) {
                taskItem.style.opacity = '0.5';
                e.target.disabled = true;
                e.target.innerText = 'Completed';
                e.target.style.backgroundColor = 'var(--success)';
                
                // Increase XP
                currentXpPercent = Math.min(100, currentXpPercent + 15);
                if (xpFill) {
                    xpFill.style.width = `${currentXpPercent}%`;
                }
            }
        });
    });
});

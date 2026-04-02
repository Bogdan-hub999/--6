export const view = {
    renderAuthButtons(role) {
        const adminLink = document.querySelector('#adminLink');
        const profileLink = document.querySelector('#profileLink');
        const loginBtn = document.querySelector('#loginBtn');
        const logoutBtn = document.querySelector('#logoutBtn');

        if (role === 'admin') {
            adminLink?.classList.remove('hidden');
            profileLink?.classList.add('hidden');
            loginBtn?.classList.add('hidden');
            logoutBtn?.classList.remove('hidden');
        } else if (role === 'user') {
            adminLink?.classList.add('hidden');
            profileLink?.classList.remove('hidden');
            loginBtn?.classList.add('hidden');
            logoutBtn?.classList.remove('hidden');
        } else {
            adminLink?.classList.add('hidden');
            profileLink?.classList.add('hidden');
            loginBtn?.classList.remove('hidden');
            logoutBtn?.classList.add('hidden');
        }

        document.querySelectorAll('.admin-only').forEach(el => {
            role === 'admin' ? el.classList.remove('hidden') : el.classList.add('hidden');
        });
        document.querySelectorAll('.user-only').forEach(el => {
            role === 'user' ? el.classList.remove('hidden') : el.classList.add('hidden');
        });
    },

    renderProfile(user) {
        const profileRole = document.querySelector('#profileRole');
        if (profileRole) profileRole.textContent = `Роль: ${user.role} (${user.username})`;
        const profileSection = document.querySelector('#profileSection');
        if (profileSection) {
            if (user.role === 'user' || user.role === 'admin') {
                profileSection.classList.remove('hidden');
            } else {
                profileSection.classList.add('hidden');
            }
        }
    },

    renderCourses(courses) {
        const coursesList = document.querySelector('#coursesList');
        if (!coursesList) return;
        if (!courses.length) {
            coursesList.innerHTML = '<p>Немає курсів за цим запитом.</p>';
            return;
        }
        coursesList.innerHTML = `<table class="table"><thead><tr><th>Назва</th><th>Опис</th><th>Мітка</th></tr></thead><tbody>${courses.map(c => `<tr><td>${c.title}</td><td>${c.description}</td><td><span class="badge">курс</span></td></tr>`).join('')}</tbody></table>`;
    },

    renderAdminTable(courses) {
        const adminTable = document.querySelector('#adminTable');
        if (!adminTable) return;
        if (!courses.length) {
            adminTable.innerHTML = '<p>Немає курсів</p>';
            return;
        }
        adminTable.innerHTML = `
            <table class="table">
                <thead><tr><th>ID</th><th>Назва</th><th>Опис</th><th>Дії</th></tr></thead>
                <tbody>${courses.map(c => `
                    <tr data-id="${c.id}">
                        <td>${c.id}</td>
                        <td>${c.title}</td>
                        <td>${c.description}</td>
                        <td>
                            <button class="success admin-edit" data-id="${c.id}">Редагувати</button>
                            <button class="danger admin-delete" data-id="${c.id}">Видалити</button>
                        </td>
                    </tr>
                `).join('')}</tbody>
            </table>
        `;
    },

    openModal(modalId) {
        const modal = document.querySelector(`#${modalId}`);
        if (modal) modal.classList.remove('hidden');
    },
    closeModal(modalId) {
        const modal = document.querySelector(`#${modalId}`);
        if (modal) modal.classList.add('hidden');
    },

    showMessage(message, type='success') {
        let toast = document.querySelector('#appToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'appToast';
            toast.style.position = 'fixed';
            toast.style.bottom = '16px';
            toast.style.right = '16px';
            toast.style.zIndex = '999';
            document.body.append(toast);
        }
        toast.textContent = message;
        toast.style.padding = '10px 14px';
        toast.style.borderRadius = '8px';
        toast.style.color = '#fff';
        toast.style.background = type === 'danger' ? '#dc3545' : '#198754';
        setTimeout(() => { toast.style.opacity = '0'; }, 1900);
        setTimeout(() => { toast.remove(); }, 2400);
    }
};
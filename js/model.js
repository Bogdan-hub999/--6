export const model = {
    currentUser: JSON.parse(localStorage.getItem('mvc_user')) || { role: 'guest', username: 'Гість' },
    courses: [],

    loadState() {
        const savedCourses = JSON.parse(localStorage.getItem('mvc_courses'));
        if (Array.isArray(savedCourses)) this.courses = savedCourses;
        else {
            this.courses = [
                { id: 1, title: 'Курс JavaScript', description: 'Основи JS, DOM, ES6+' },
                { id: 2, title: 'Курс HTML/CSS', description: 'Структура та стилізація веб-сторінок' },
                { id: 3, title: 'Курс MVC', description: 'Архітектура Model-View-Controller' }
            ];
            this.saveCourses();
        }
    },

    saveState() {
        localStorage.setItem('mvc_user', JSON.stringify(this.currentUser));
    },

    saveCourses() {
        localStorage.setItem('mvc_courses', JSON.stringify(this.courses));
    },

    login(username, password) {
        const mapping = {
            admin: { pass: 'admin', role: 'admin' },
            user: { pass: 'user', role: 'user' }
        };
        if (mapping[username] && mapping[username].pass === password) {
            this.currentUser = { role: mapping[username].role, username };
            this.saveState();
            return true;
        }
        return false;
    },

    logout() {
        this.currentUser = { role: 'guest', username: 'Гість' };
        this.saveState();
    },

    setRole(role) {
        const names = { guest: 'Гість', user: 'Користувач', admin: 'Адмін' };
        if (!['guest', 'user', 'admin'].includes(role)) return;
        this.currentUser = { role, username: names[role] };
        this.saveState();
    },

    isAdmin() {
        return this.currentUser.role === 'admin';
    },

    isUser() {
        return this.currentUser.role === 'user';
    },

    getCourses() {
        return [...this.courses];
    },

    filterCourses(query) {
        const q = query.trim().toLowerCase();
        if (!q) return this.getCourses();
        return this.courses.filter(c => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    },

    createCourse(data) {
        const newItem = { id: Date.now(), ...data };
        this.courses.unshift(newItem);
        this.saveCourses();
        return newItem;
    },

    updateCourse(id, data) {
        const idx = this.courses.findIndex(x => x.id === Number(id));
        if (idx === -1) return false;
        this.courses[idx] = { ...this.courses[idx], ...data };
        this.saveCourses();
        return true;
    },

    deleteCourse(id) {
        const idx = this.courses.findIndex(x => x.id === Number(id));
        if (idx === -1) return false;
        this.courses.splice(idx, 1);
        this.saveCourses();
        return true;
    }
};
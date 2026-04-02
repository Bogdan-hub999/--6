import { model } from './model.js';
import { view } from './view.js';

const app = {
    init() {
        model.loadState();
        view.renderAuthButtons(model.currentUser.role);
        view.renderProfile(model.currentUser);

        if (document.body.id === 'page-index') {
            this.initIndex();
        } else if (document.body.id === 'page-admin') {
            if (!model.isAdmin()) {
                alert('Доступ дозволено лише адміністраторам. Ви будете перенаправлені.');
                window.location.assign('index.html');
                return;
            }
            this.initAdmin();
        }
    },

    initIndex() {
        const courses = model.getCourses();
        view.renderCourses(courses);

        const loginBtn = document.querySelector('#loginBtn');
        const logoutBtn = document.querySelector('#logoutBtn');
        const closeLogin = document.querySelector('#closeLogin');
        const loginModal = document.querySelector('#loginModal');
        const loginForm = document.querySelector('#loginForm');

        loginBtn?.addEventListener('click', () => view.openModal('loginModal'));
        closeLogin?.addEventListener('click', () => view.closeModal('loginModal'));

        loginForm?.addEventListener('submit', e => {
            e.preventDefault();
            const form = e.currentTarget;
            const username = form.username.value.trim();
            const password = form.password.value.trim();
            if (model.login(username, password)) {
                view.showMessage('Успішно увійшли', 'success');
                view.closeModal('loginModal');
                this.refresh();
                form.reset();
            } else {
                view.showMessage('Невірний аккаунт або пароль', 'danger');
            }
        });

        logoutBtn?.addEventListener('click', () => {
            model.logout();
            this.refresh();
            view.showMessage('Вихід виконано', 'success');
        });

        const searchInput = document.querySelector('#searchInput');
        searchInput?.addEventListener('input', e => {
            const query = e.target.value;
            view.renderCourses(model.filterCourses(query));
        });

        const roleSwitcher = document.querySelector('#roleSwitcher');
        const applyRole = document.querySelector('#applyRole');
        applyRole?.addEventListener('click', () => {
            const role = roleSwitcher.value;
            model.setRole(role);
            this.refresh();
            view.showMessage(`Роль змінена на ${role}`);
        });
    },

    initAdmin() {
        view.renderAdminTable(model.getCourses());

        const openCourseModal = document.querySelector('#openCourseModal');
        const closeCourseModal = document.querySelector('#closeCourseModal');
        const courseModal = document.querySelector('#courseModal');
        const courseForm = document.querySelector('#courseForm');
        const logoutBtn = document.querySelector('#logoutBtn');
        const searchInput = document.querySelector('#searchInput');

        openCourseModal?.addEventListener('click', () => {
            courseForm.id.value = '';
            courseForm.title.value = '';
            courseForm.description.value = '';
            document.querySelector('#courseModalTitle').textContent = 'Додати курс';
            view.openModal('courseModal');
        });

        closeCourseModal?.addEventListener('click', () => view.closeModal('courseModal'));

        courseForm?.addEventListener('submit', e => {
            e.preventDefault();
            const id = courseForm.id.value;
            const title = courseForm.title.value.trim();
            const description = courseForm.description.value.trim();
            if (!title || !description) {
                view.showMessage('Заповніть всі поля', 'danger');
                return;
            }
            if (id) {
                model.updateCourse(id, { title, description });
                view.showMessage('Курс оновлено');
            } else {
                model.createCourse({ title, description });
                view.showMessage('Курс додано');
            }
            view.closeModal('courseModal');
            this.renderAdminCourses();
        });

        logoutBtn?.addEventListener('click', () => {
            model.logout();
            window.location.assign('index.html');
        });

        searchInput?.addEventListener('input', e => {
            const query = e.target.value;
            this.renderAdminCourses(query);
        });

        document.body.addEventListener('click', e => {
            const target = e.target;
            if (target.matches('.admin-edit')) {
                const id = target.dataset.id;
                const course = model.getCourses().find(c => c.id === Number(id));
                if (!course) return;
                courseForm.id.value = course.id;
                courseForm.title.value = course.title;
                courseForm.description.value = course.description;
                document.querySelector('#courseModalTitle').textContent = 'Редагувати курс';
                view.openModal('courseModal');
            }
            if (target.matches('.admin-delete')) {
                const id = target.dataset.id;
                if (!id) return;
                if (confirm('Підтвердьте видалення курсу.')) {
                    model.deleteCourse(id);
                    view.showMessage('Курс видалено');
                    this.renderAdminCourses();
                }
            }
        });
    },

    renderAdminCourses(filter = '') {
        const courses = filter ? model.filterCourses(filter) : model.getCourses();
        view.renderAdminTable(courses);
    },

    refresh() {
        view.renderAuthButtons(model.currentUser.role);
        view.renderProfile(model.currentUser);
        if (document.body.id === 'page-index') {
            const query = document.querySelector('#searchInput')?.value ?? '';
            view.renderCourses(model.filterCourses(query));
        }
    }
};

app.init();
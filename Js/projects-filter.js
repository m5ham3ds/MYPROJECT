// تصفية المشاريع - نسخة منظمة ومحسّنة
class ProjectsFilter {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.projectItems = document.querySelectorAll('.project-item-detailed');
        this.init();
    }

    init() {
        if (!this.filterButtons.length || !this.projectItems.length) return;

        this.setupEventListeners();
        this.injectFilterStyles();
    }

    /* ------------------------------------
       Event Listeners
    ------------------------------------ */
    setupEventListeners() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // إزالة النشاط من جميع الأزرار
                this.filterButtons.forEach(btn => btn.classList.remove('active'));

                // إضافة النشاط للزر المحدد
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter') || 'all';
                this.filterProjects(filterValue);
            });
        });
    }

    /* ------------------------------------
       Filtering Logic
    ------------------------------------ */
    filterProjects(filterValue) {
        this.projectItems.forEach(item => {
            const categoryAttr = item.getAttribute('data-category') || '';
            const categories = categoryAttr.split(' ').map(c => c.trim()).filter(Boolean);

            if (filterValue === 'all' || categories.includes(filterValue)) {
                this.showProject(item);
            } else {
                this.hideProject(item);
            }
        });

        this.rearrangeGrid();
    }

    showProject(item) {
        item.style.display = 'block';
        // نعطي المتصفح لحظة صغيرة قبل تشغيل الأنيميشن
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }, 20);
    }

    hideProject(item) {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        setTimeout(() => {
            item.style.display = 'none';
        }, 300); // نفس مدة الـ transition في CSS
    }

    rearrangeGrid() {
        const container = document.querySelector('.projects-grid-detailed');
        if (!container) return;

        container.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            container.style.transition = '';
        }, 300);
    }

    /* ------------------------------------
       Styles Injection
    ------------------------------------ */
    injectFilterStyles() {
        if (document.querySelector('#filter-styles')) return;

        const styles = document.createElement('style');
        styles.id = 'filter-styles';
        styles.textContent = `
            .filter-buttons {
                display: flex;
                justify-content: center;
                flex-wrap: wrap;
                gap: 1rem;
                margin-bottom: 3rem;
            }
            
            .filter-btn {
                padding: 0.75rem 1.5rem;
                background: var(--bg-secondary);
                border: 2px solid var(--border-color);
                border-radius: var(--radius);
                color: var(--text-secondary);
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                position: relative;
                overflow: hidden;
            }
            
            .filter-btn:hover {
                background: var(--primary-color);
                color: white;
                border-color: var(--primary-color);
                transform: translateY(-2px);
            }
            
            .filter-btn.active {
                background: var(--primary-color);
                color: white;
                border-color: var(--primary-color);
                box-shadow: var(--shadow);
            }
            
            .projects-grid-detailed {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                gap: 2rem;
            }
            
            .project-item-detailed {
                transition: all 0.3s ease;
                opacity: 1;
                transform: scale(1);
            }
            
            @media (max-width: 768px) {
                .projects-grid-detailed {
                    grid-template-columns: 1fr;
                }
                
                .filter-buttons {
                    gap: 0.5rem;
                }
                
                .filter-btn {
                    padding: 0.5rem 1rem;
                    font-size: 0.9rem;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// تهيئة تصفية المشاريع عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.projectsFilter = new ProjectsFilter();
});
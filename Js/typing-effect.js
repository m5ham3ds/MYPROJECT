// تأثير الكتابة الآلية - نسخة منظمة
class TypingEffect {
    constructor() {
        this.instances = [];
        this.init();
    }

    /* ------------------------------------
       Initialization
    ------------------------------------ */
    init() {
        this.setupInstances();
    }

    setupInstances() {
        const typingElements = document.querySelectorAll('.typing-effect');

        typingElements.forEach((element) => {
            const textsAttr = element.getAttribute('data-texts');
            const texts = textsAttr
                ? JSON.parse(textsAttr)
                : ['مطور ويب', 'مصمم واجهات', 'مبرمج تطبيقات'];

            const speed = parseInt(element.getAttribute('data-speed') || '100', 10);
            const delay = parseInt(element.getAttribute('data-delay') || '2000', 10);

            const instance = {
                element,
                texts,
                speed,
                delay,
                textIndex: 0,
                charIndex: 0,
                isDeleting: false,
                timeout: null
            };

            this.instances.push(instance);
            this.startTyping(instance);
        });
    }

    /* ------------------------------------
       Typing Logic
    ------------------------------------ */
    startTyping(instance) {
        const { element, texts, speed, delay } = instance;
        const currentText = texts[instance.textIndex];

        if (instance.isDeleting) {
            // حالة الحذف
            element.textContent = currentText.substring(0, instance.charIndex - 1);
            instance.charIndex--;
        } else {
            // حالة الكتابة
            element.textContent = currentText.substring(0, instance.charIndex + 1);
            instance.charIndex++;
        }

        // عند اكتمال الكتابة
        if (!instance.isDeleting && instance.charIndex === currentText.length) {
            instance.timeout = setTimeout(() => {
                instance.isDeleting = true;
                this.startTyping(instance);
            }, delay);
            return;
        }

        // عند انتهاء الحذف
        if (instance.isDeleting && instance.charIndex === 0) {
            instance.isDeleting = false;
            instance.textIndex = (instance.textIndex + 1) % texts.length;

            instance.timeout = setTimeout(() => {
                this.startTyping(instance);
            }, 500);
            return;
        }

        // الاستمرار في الكتابة/الحذف
        const typeSpeed = instance.isDeleting ? speed / 2 : speed;
        instance.timeout = setTimeout(() => {
            this.startTyping(instance);
        }, typeSpeed);
    }

    /* ------------------------------------
       Destroy / Cleanup
    ------------------------------------ */
    destroy() {
        this.instances.forEach((instance) => {
            if (instance.timeout) {
                clearTimeout(instance.timeout);
            }
        });
        this.instances = [];
    }
}

// تهيئة تأثير الكتابة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.typingEffect = new TypingEffect();
});
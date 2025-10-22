(() => {
    const MIN_W = 100;
    const MAX_W = 700;
  
    function setup() {
        const form = document.querySelector('.intro-form');
        const input = document.getElementById('your-name');
        if (!form || !input) return;
    
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'clear-btn';
        clearBtn.textContent = '✕';
        form.appendChild(clearBtn);
    
        const mirror = document.createElement('span');
        mirror.style.visibility = 'hidden';
        document.body.appendChild(mirror);

        function syncMirrorStyles() {
            const cs = getComputedStyle(input);
            mirror.style.fontSize = cs.fontSize;
            mirror.style.letterSpacing = cs.letterSpacing;
        }
  
        function resizeToContent() {
            syncMirrorStyles();
            const cs = getComputedStyle(input);
            const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
            const borderX = parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
    
            mirror.textContent = input.value || input.placeholder || '';
            const textW = mirror.offsetWidth;
            const target =
            Math.min(MAX_W, Math.max(MIN_W, Math.ceil(textW + padX + borderX + 2)));
            input.style.width = target + 'px';
        }
    
        function showClear(show) {
            clearBtn.style.display = show ? 'inline-flex' : 'none';
            clearBtn.style.alignItems = 'center';
            clearBtn.style.justifyContent = 'center';
        }
    
        form.addEventListener('submit', (e) => {
            e.preventDefault();
        });
    
        input.addEventListener('input', () => {
            const hasText = input.value.length > 0;
            showClear(hasText);
            resizeToContent();
        });
    
        clearBtn.addEventListener('click', () => {
            input.value = '';
            showClear(false);
            resizeToContent();
        });
    
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(resizeToContent).catch(() => {});
        }
    
        // Recompute on window resize (just in case)
        window.addEventListener('resize', resizeToContent);
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();  
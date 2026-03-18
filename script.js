window.onload = function() {
    const hoverSound = document.getElementById('hover-sound');
    const selectSound = document.getElementById('select-sound');
    const disabledSound = document.getElementById('disabled-sound');

    const menu = document.getElementById('menu-page');
    const menuPages = Array.from(document.getElementsByClassName('page-container'));
    const enabledButtons = Array.from(document.getElementsByClassName('enabled'));
    const disabledButtons = Array.from(document.getElementsByClassName('disabled'));

    const backButtons = Array.from(document.getElementsByClassName('back-button'));
    const blogButtons = Array.from(document.getElementsByClassName('blog-buttons'));
    const blogEntries = Array.from(document.getElementsByClassName('blog-entry'));
    const blogButtonWrapper = document.getElementById('blog-button-wrapper');

    selectSound.volume = 0.3;
    hoverSound.volume = 0.3;
    disabledSound.volume = 0.3;

    enabledButtons.forEach((button, index) => {
        button.addEventListener('mouseover', () => {
            hoverSound.currentTime = 0;
            hoverSound.play();
        });
        button.addEventListener('click', () => {
            const pageToShow = menuPages[index];
            selectSound.currentTime = 0;
            selectSound.play();
            menu.classList.add('hidden');
            setTimeout(() => {
                menu.style.display = 'none';
                pageToShow.style.display = 'flex';
                setTimeout(() => pageToShow.classList.add('visible'), 10);
            }, 2000);
        });
    });

    disabledButtons.forEach(button => {
        button.addEventListener('click', () => {
            disabledSound.currentTime = 0;
            disabledSound.play();
        });
    });

    blogButtons.forEach((button, index) => {
        button.addEventListener('mouseover', () => {
            hoverSound.currentTime = 0;
            hoverSound.play();
        });
        button.addEventListener('click', () => {
            selectSound.currentTime = 0;
            selectSound.play();
            blogButtonWrapper.classList.add('hidden');
            setTimeout(() => {
                blogButtonWrapper.style.display = 'none';
                blogEntries.forEach(entry => {
                    entry.style.display = 'none';
                    entry.classList.remove('visible');
                });
                blogEntries[index].style.display = 'block';
                setTimeout(() => blogEntries[index].classList.add('visible'), 10);
            }, 800);
        });
    });

    backButtons.forEach(button => {
        button.addEventListener('mouseover', () => {
            hoverSound.currentTime = 0;
            hoverSound.play();
        });
        button.addEventListener('click', () => {
            const parentPage = button.closest('.page-container');
            selectSound.currentTime = 0;
            selectSound.play();

            if (parentPage && parentPage.id === 'blog-page') {
                const openEntry = blogEntries.find(entry => entry.style.display === 'block');

                if (openEntry) {
                    openEntry.classList.remove('visible');
                    setTimeout(() => {
                        openEntry.style.display = 'none';
                        blogButtonWrapper.style.display = 'block';
                        setTimeout(() => blogButtonWrapper.classList.remove('hidden'), 10);
                    }, 800);
                } else {
                    exitToMenu(parentPage);
                }
            } else if (parentPage) {
                exitToMenu(parentPage);
            }
        });
    });

    function exitToMenu(page) {
        page.classList.remove('visible');
        setTimeout(() => {
            page.style.display = 'none';
            menu.style.display = 'block';
            setTimeout(() => menu.classList.remove('hidden'), 10);
        }, 2000);
    }
};

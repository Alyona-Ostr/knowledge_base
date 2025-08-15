const themes = [
    {
        title: "Тема 1",
        subthemes: [
            { title: "Подтема 1.1", content: "Некий текст, привязанный к Подтеме 1.1" },
            { title: "Подтема 1.2", content: "Некий текст, привязанный к Подтеме 1.2" },
            { title: "Подтема 1.3", content: "Некий текст, привязанный к Подтеме 1.3" }
        ]
    },
    {
        title: "Тема 2",
        subthemes: [
            { title: "Подтема 2.1", content: "Некий текст, привязанный к Подтеме 2.1" },
            { title: "Подтема 2.2", content: "Некий текст, привязанный к Подтеме 2.2" },
            { title: "Подтема 2.3", content: "Некий текст, привязанный к Подтеме 2.3" }
        ]
    }
];

function loadSubthemes(themeIndex) {
    const subthemeList = document.getElementById("subthemeList");
    subthemeList.innerHTML = "";

    themes[themeIndex].subthemes.forEach((subtheme, index) => {
        const li = document.createElement("li");
        li.textContent = subtheme.title;
        li.onclick = () => selectSubtheme(themeIndex, index);
        subthemeList.appendChild(li);
    });
}

function selectTheme(index) {
    const themeListItems = document.querySelectorAll("#themeList li");
    themeListItems.forEach((item, i) => {
        item.classList.toggle("active", i === index);
    });

    loadSubthemes(index);
    selectSubtheme(index, 0); // Выбираем первую подтему
}

function selectSubtheme(themeIndex, subthemeIndex) {
    const subthemeListItems = document.querySelectorAll("#subthemeList li");
    subthemeListItems.forEach((item, i) => {
        item.classList.toggle("active", i === subthemeIndex);
    });

    const contentText = document.getElementById("contentText");
    contentText.textContent = themes[themeIndex].subthemes[subthemeIndex].content;
}

// Инициализация
window.onload = () => {
    selectTheme(0); // Загружаем первую тему при загрузке страницы
};

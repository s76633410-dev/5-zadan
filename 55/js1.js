
document.getElementById("btn").addEventListener("click", obliczPole);

function obliczPole() {
    const a = parseFloat(document.getElementById("a").value);
    const b = parseFloat(document.getElementById("b").value);
    const c = parseFloat(document.getElementById("c").value);
    const wynik = document.getElementById("wynik");

    // Проверка: введены ли числа
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        wynik.textContent = "Wpisz poprawne liczby!";
        wynik.style.color = "red";
        return;
    }

    // Проверка условия существования треугольника
    if (a + b <= c || a + c <= b || b + c <= a) {
        wynik.textContent = "Z podanych boków nie sposób utworzyć trójkąta!";
        wynik.style.color = "red";
        return;
    }

    // Полупериметр
    const s = (a + b + c) / 2;

    // Формула Герона
    const pole = Math.sqrt(s * (s - a) * (s - b) * (s - c));

    wynik.textContent = "Pole trójkąta wynosi: " + pole.toFixed(4);
    wynik.style.color = "black";
}

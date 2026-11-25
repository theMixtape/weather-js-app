const btn1 = document.querySelector('#btn1');
const out = document.querySelector('#out');

let count = 5;
out.textContent = count;

const interval = setInterval(() => {
    count--;
    out.textContent = count;

    if (count === 0) {
        clearInterval(interval);
        out.textContent = "0";
        document.querySelector('#message').textContent = "Час вийшов!";
        btn1.disabled = true;
    }
}, 1000);

btn1.addEventListener('click', () => {
    clearInterval(interval);
    btn1.disabled = true;
    out.textContent = "0";
    document.querySelector('#message').textContent = "Ти зупинився вчасно!";
});
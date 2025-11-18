let arr = ["Geto", "Ryomen Sukuna", "Yuji", "Theo Nott", "lorenzo zurzolo", "Satoru Gojo", "Hisoka", "Oliver Farrow", "Hawke trent", "noah watson", "Liam Callahan",]
let btn = document.querySelector("button");
let main = document.querySelector("main");

function random(a) {
    return Math.floor(Math.random() * a);
}

btn.addEventListener("click", function () {
    let c1 = random(256);
    let c2 = random(256);
    let c3 = random(256);
    let h1 = document.createElement('h1');

    h1.innerHTML = arr[random(arr.length)];
    h1.style.color = "white";
    h1.style.position = "absolute";
    h1.style.top = `${random(80)}%`;
    h1.style.left = `${random(80)}%`;
    h1.style.scale = random(3);
    h1.style.rotate = `${random(261)}deg`;
    h1.style.fontFamily = `font${random(10)}`;
    h1.style.color = `rgb(${c1},${c2},${c3})`;
    h1.style.filter = `drop-shadow(0 0 20px rgb(${c1},${c2},${c3}))`;

    main.appendChild(h1);
})
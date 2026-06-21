function drop_menu() {
    let click_count = 0;
    click_count++;
    let nav = document.querySelector("nav");
    nav.style.opacity = '100';
    let menu = document.getElementById('bars_img');
    menu.src = "cross.svg"
    delay_2();
}


function delay(delayInSeconds = 1) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve()
        }, delayInSeconds * 1000);
    })
}
async function delay_2() {
    let nav = document.querySelector("nav");
    var menu = document.getElementById('bars_img');

    await delay(1);
    nav.style.opacity = '0';
    menu.src = "menu.svg"

}
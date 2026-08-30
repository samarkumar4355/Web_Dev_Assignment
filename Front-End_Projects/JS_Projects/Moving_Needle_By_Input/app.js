function MoveNeedle(){
    let input = document.querySelector('.input');
    let value = input.value;

    let angle = (-value/180 )*180 + 90;

    document.getElementById('needle').style.transform = `rotate(${angle}deg)`;
}
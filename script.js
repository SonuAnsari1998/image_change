
let deg=0;
const inputURL =document.querySelector('#inp');
const image = document.querySelector('#image')

function change(){
    image.src = inputURL.value

}

function rotate(){
    deg =deg+720;
    image.style.transform=`rotate(${deg}deg)`
}

function deleteImage(){
    image.remove()
}
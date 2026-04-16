import { previewArea,leftBtn,rightBtn,imageEl } from "./ui";
import { createImage } from "../utills/createImage";
import { imageIndex } from "./data";

function getImage():NodeListOf<HTMLImageElement>{
    return imageEl.querySelectorAll('img');
}

function updateButton(index:number){
    const img=getImage();
    leftBtn.disabled=(index===0);
    console.log(index);
    console.log('img',img.length-2);
    rightBtn.disabled=(index===img.length-1);
}

export function viewImage(index:number){
    const img=getImage();
    previewArea.innerHTML='';
    previewArea.appendChild(createImage(img[index].src, 'dummy-img'));
    imageIndex.startIndex=index;
    updateButton(index);
}

export function prevImage(){
    imageIndex.startIndex--;
    viewImage(imageIndex.startIndex);
    updateButton(imageIndex.startIndex);
}
export function nextImage(){
    imageIndex.startIndex++;
    viewImage(imageIndex.startIndex);
    updateButton(imageIndex.startIndex);
}
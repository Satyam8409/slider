import { imageEl,leftBtn,rightBtn} from "./features/ui";
import { nextImage, prevImage, viewImage } from "./features/imageViewer";

imageEl.addEventListener('click',(e:Event)=>{
  const target=e.target as HTMLImageElement;
  console.log(target);
  if(target.tagName=='IMG'){
    const images:NodeListOf<HTMLImageElement>=imageEl.querySelectorAll('img');
    // console.log('image:',images[0]);
    const index=Array.from(images).indexOf(target);
    console.log('target',index);
    
    viewImage(index);
  }
})


leftBtn.addEventListener('click',prevImage)
rightBtn.addEventListener('click',nextImage)

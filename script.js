// Initialize Lenis
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

document.querySelectorAll(".elem").forEach((elem) => {
  let image = elem.querySelector("img");
  let tl = gsap.timeline();
  let xTrans = gsap.utils.random(-100, 100);
  tl 
    .set(image,{
        transformOrigin:`${xTrans<0?0 : '100%'}`,
    }, "start")
    .to(image, {
        scale:0,
        // rotate:xTrans,
        ease:"none",
        scrollTrigger:{
            trigger:image,
            // markers:true,
            start:"top top",
            end:"bottom top",
            scrub:true,
        }
    }, "start")
    .to(elem,{
        xPercent:xTrans,
        ease:"power4.easeInOut",
        scrollTrigger:{
            trigger:image,
            start:"top bottom",
            end:"bottom top",
            scrub:true,
        }
    })
});

function animate_thatsAllFolks(txtNum) {
	var tl = gsap.timeline();

  tl.set(`#svg-txt${txtNum}-circles`, { opacity: 1 })
    .from(`#txt${txtNum}-all-circles`, { y: 100, duration: 1, ease: "back.out(1.7)" }, 0)
    .from([`#txt${txtNum}-circle-1`, `#txt${txtNum}-circle-2`, `#txt${txtNum}-circle-3`, `#txt${txtNum}-circle-4`], {
      attr: { r: 0 },
      y: 10,
      duration: 0.8,
      stagger: 0.02,
      ease: "back.out(1)"
    }, 0);

  return tl;
}

function animate_removeThatsAllFolks(txtNum) {
	var tl = gsap.timeline();

  tl
    .to(`#txt${txtNum}-all-circles`, { y: 100, duration: 0.5, ease: "back.out(1.7)" }, 0)
    .to([`#txt${txtNum}-circle-1`, `#txt${txtNum}-circle-2`, `#txt${txtNum}-circle-3`, `#txt${txtNum}-circle-4`], {
      attr: { r: 0 },
      y: 10,
      duration: 0.5,
      stagger: 0.02,
      ease: "back.out(1)"
    }, 0);

  return tl;
}

function animate_burst(txtNum) {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power4.out" }});
	tl
		.set(`#burst${txtNum}`, { opacity: 1, scale: 0 })
		.set(`#burst${txtNum}-top`, { svgOrigin: '250 182', scaleY: 0 })
		.set(`#burst${txtNum}-bottom`, { svgOrigin: '250 318', scaleY: 0 })
		.set(`#burst${txtNum}-right`, { svgOrigin: '318 250', scaleX: 0 })
		.set(`#burst${txtNum}-left`, { svgOrigin: '182 250', scaleX: 0 })
		.to(`#burst${txtNum}`, { scale: 1, opacity: 1 }, 'start')
		.to(`#burst${txtNum}-top`, { scaleY: 1, duration: 2 }, 'start+=0.5')
		.to(`#burst${txtNum}-bottom`, { scaleY: 1, duration: 2 }, 'start+=0.5')
		.to(`#burst${txtNum}-right`, { scaleX: 1, duration: 2 }, 'start+=0.5')
		.to(`#burst${txtNum}-left`, { scaleX: 1, duration: 2 }, 'start+=0.5')
		.to(`#burst${txtNum}`, { scale: 0, opacity: 0 }, 'start+=1.25')
	return tl;
}

function frame1() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
  tl
		.set('.fromTop', {y:40, opacity: 1})
		.set("#txt1a", { svgOrigin: '27 44' })
		.call(animate_thatsAllFolks, [1], this, 'txt1')
		.to("#logo", { opacity: 1, duration: 0.5}, 'txt1')
		.to("#txt1a", { y: 0}, 'txt1+=0.25')
		.to("#txt1b", { y: 0}, 'txt1+=0.75')
		.to("#txt1c", { opacity: 1}, 'txt1+=1')
		.call(animate_burst, [1], 2)
		.call(animate_burst, [2], 3.5)
	return tl;
};
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.to("#txt1b", {opacity: 0 }, 'txt2')
		.to("#logo", {opacity: 0 }, 'txt2+=0.15')
		.to("#txt1c", {opacity: 0 }, 'txt2+=0.3')
		.call(animate_removeThatsAllFolks, [1], this, 'txt2+=0.5')
		.call(animate_thatsAllFolks, [2], this, 'txt2+=1.5')

		.to("#txt2b", { y: 0 }, 'txt2+=1.25')
		.call(animate_burst, [3], 2)
		.call(animate_burst, [4], 3.5);
	return tl;
};
function frame3() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.call(animate_removeThatsAllFolks, [2], this, 'start')
		.to("#txt2", { opacity: 0}, 'start')
		.to("#txt1a", { scale: 1.07}, 'start+=0.25')

		.to("#img3", { y: "-100%", duration: 0.5}, 'start+=0.3')
		.to("#txt3b", { y: 0 }, 'txt3+=0.3')
		.to("#txt3c", { y: 0 }, 'txt3+=0.5')
		.to("#txt3d", { y: 0 }, 'txt3+=0.7')
		.to("#txt3e", { opacity: 1 }, 'txt3b+=0.75')
		.to("#legal-cta-button", { opacity: 1 }, 'txt3b+=0.75')
	return tl;
};

// Legal Overlay
var legalOverlayReveal = gsap.timeline({ paused: true, defaults: { duration: 0.25, ease: "power1.inOut" }});
	legalOverlayReveal.to('#legal-overlay', { top: 0 }, 'toggle');

function openLegalOverlay() {
	legalOverlayReveal.play();
}
function closeLegalOverlay() {
	legalOverlayReveal.reverse();
}

new PerfectScrollbar('#legal-overlay-inner');

// Master Animation
function masterAnimation() { 		
	var tl = gsap.timeline();
	tl
		
		.add(frame1(), "0")
		.add(frame2(), "+=3")
		.add(frame3(), "+=3");
	return tl;
};

window.onload = function(e) {
	window.ad = new masterAnimation();
};
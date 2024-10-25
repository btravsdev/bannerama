function kenBurns(e) {
	var tl = gsap.timeline({ defaults: { duration: 10, ease: "none" }});
	tl
		.set(e, { rotation:0.01, z:0.1 })
		.to(e, { scale: 1.1 }, "start");
	return tl;
}

function frame1() {
	var tl = gsap.timeline({ defaults: { duration: 1, ease: "power1.inOut" }});
  tl
		.set(["#txt1a","#txt1b"], { opacity: 1, y: 40, })
		.call(kenBurns, ["#img1"], this, 'start')
		.to("#logo", { opacity: 1 }, 'start+=0.2')
		.to("#txt1a", { y: 0 }, 'start+=0.5')
		.to("#txt1b", { y: 0 }, 'start+=0.7')
		.to("#txt1c", { opacity: 1 }, 'start+=2')
	return tl;
};
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.set("#line1", { y: 459, x: "-100%", opacity: 1 })
		.set("#line2", { y: -72, x: "-100%", opacity: 1 })
		.set("#frame2-overlay-inner", { opacity: 1 })
		.set(['#txt2a','#txt2b'], { opacity: 1, y: 40 })
		.set(['#img2a-wrapper','#img2b-wrapper'], { height: 0 })
		.call(kenBurns, ["#img2a"], this, 'txt1end')
		.call(kenBurns, ["#img2b"], this, 'txt1end')
		.to("#txt1", { x: "100%"}, 'txt1end')
		.to("#img1-wrapper", { x: "100%", opacity: 0 }, 'txt1end+=0.01')
		.to(["#line1","#line2"], { x: 0 }, 'txt1end+=0.05')
		.to("#img2b-wrapper", { opacity: 1, height: "239px", duration: 0.6 }, 'txt1end+=0.25')
		.to("#img2a-wrapper", { opacity: 1, height: "239px", duration: 0.6 }, 'txt1end+=0.5')

		.to("#txt2a", { y: 0 }, 'start-=0.2')
		.to("#txt2b", { y: 0 }, 'start')
	return tl;
};
function frame3() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.set(['#txt3b','#txt3c','#txt3d','#txt3e','#txt3f','#txt3g'], { opacity: 1, y: 40 })
		.set('#txt3a', { opacity: 1 })
		.to("#img2-wrapper", { opacity: 0 }, 'txt2end')
		.to(["#line1","#line2"], { y: 0 }, 'txt2end')
		.to("#txt3-inner", { top: 0 }, 'txt2end+=0.01')
		.to("#txt3", { height: "100%", top: 0}, 'txt2end+=0.01')
		.to("#frame2-overlay", { height: "100%", top: 0 }, 'txt2b+=0.01')
		.to("#txt3a", { y: 0 }, 'txt3b+=0.25')
		.to("#txt3b", { y: 0, opacity: 1 }, 'txt3b-=0.5')
		.to("#txt3c", { y: 0, opacity: 1 }, 'txt3b-=0.25')
		.to("#txt3d", { y: 0, opacity: 1 }, 'txt3b-=0.15')
		.to("#txt3e", { y: 0, opacity: 1 }, 'txt3b-=0.05')
		.to("#txt3f", { y: 0, opacity: 1 }, 'txt3b+=0.05')
		.to("#txt3g", { y: 0, opacity: 1 }, 'txt3b+=0.15')
		.to("#txt3h", { opacity: 1 }, 'txt3b+=0.75')
		.to("#legal-cta-button", { opacity: 1 }, 'txt3b+=1.5')
		
		.to("#cta-hover-wrapper", { opacity: 1, duration: 0.2 }, 'cta-=0.5')
		.to('#cta-button', { scaleX: "100%", duration: .5 }, 'cta-=0.5')
		.to("#cta-text", { opacity: 1 }, 'cta-=.25')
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
  .add(frame1())
  .add(frame2(), "+=3")
	.add(frame3(), "+=3")
	;
	return tl;
};


window.onload = function(e) {
  window.ad = new masterAnimation();
};
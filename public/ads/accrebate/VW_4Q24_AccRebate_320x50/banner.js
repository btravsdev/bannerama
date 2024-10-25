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
		.set(["#txt1a","#txt1b"], { opacity: 1, y: 30, })
		.call(kenBurns, ["#img1"], this, 'start')
		.to("#logo", { opacity: 1 }, 'start+=0.2')
		.to("#txt1a", { y: 0 }, 'start+=0.5')
		.to("#txt1b", { y: 0 }, 'start+=0.7')
	return tl;
};
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.set("#line1", { x: 125, y: "-100%", opacity: 1 })
		.set("#line2", { x: 125, y: "-100%", opacity: 1 })
		.set("#frame2-overlay-inner", { opacity: 1 })
		.set(['#txt2a','#txt2b'], { opacity: 1, y: 30 })
		.set(['#img2a-wrapper','#img2b-wrapper'], { height: 0 })
		.call(kenBurns, ["#img2a"], this, 'txt1end')
		.call(kenBurns, ["#img2b"], this, 'txt1end')
		.to("#txt1", { x: "100%"}, 'txt1end')
		.to("#img1-wrapper", { x: "100%", opacity: 0 }, 'txt1end+=0.01')
		.to(["#line1","#line2"], { y: 0 }, 'txt1end+=0.05')
		.to("#img2b-wrapper", { opacity: 1, height: "100%", duration: 0.6 }, 'txt1end+=0.25')
		.to("#img2a-wrapper", { opacity: 1, height: "100%", duration: 0.6 }, 'txt1end+=0.5')

		.to("#txt2a", { y: 0 }, 'start-=0.2')
		.to("#txt2b", { y: 0 }, 'start')
	return tl;
};
function frame3() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.set(['#txt3a','#txt3b','#txt3c','#txt3d'], { opacity: 1, y: 30 })
		.set('#txt3a', { opacity: 1 })
		.set('#img3-wrapper', { opacity: 1, scale: 0.46, x: 161, y: 1, rotation:0.01, z:0.1, transformOrigin: "218px 1px" })
		.set("#txt3-inner", { left: 0 })
		.set("#txt3", { width: "100%", left: 0})
		.to("#img2-wrapper", { opacity: 0 }, 'txt2end')
		.to("#txt2", { x: -125 }, 'txt2end')
		.to(["#line1","#line2"], { x: 0 }, 'txt2end')
		.to("#frame2-overlay", { width: "100%", left: 0 }, 'txt2end+=0.01')
		.to('#img3-wrapper', { x: 36 }, 'txt2end+=0.01')
		
		.to("#txt2", { opacity: 0 }, 'txt2a+=2')

		.to("#txt3a", { y: 0, opacity: 1 }, 'txt3b-=0.75')
		.to("#txt3b", { y: 0, opacity: 1 }, 'txt3b-=0.5')
		.to("#txt3c", { y: 0, opacity: 1 }, 'txt3b-=0.25')
		.to("#txt3d", { y: 0, opacity: 1 }, 'txt3b')

		.to('#img3-wrapper', { scale: 1, x: 0, y: 0, duration: 1.25 }, 'cta+=2.5')
		.to(['#txt3a','#txt3b','#txt3c','#txt3d'], { opacity: 0 }, 'cta+=2.5')
		.to("#legal-cta-button", { opacity: 1 }, 'cta+=2.5')		
		.to("#cta-hover-wrapper", { opacity: 1, duration: 0.2 }, 'cta+=3.5')
		.to('#cta-button', { scaleX: "100%", duration: .5 }, 'cta+=3.5')
		.to("#cta-text", { opacity: 1 }, 'cta+=3.75')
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
  .add(frame2(), "+=2.5")
	.add(frame3(), "+=2.5")
	;
	return tl;
};


window.onload = function(e) {
  window.ad = new masterAnimation();
};
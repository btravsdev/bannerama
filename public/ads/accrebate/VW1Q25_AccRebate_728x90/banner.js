function animate_kenburns(img) {
	gsap.set(img, {scale:1, rotation:0.01, z:0.1, transformOrigin: '50% 50%'})

	var tl = gsap.timeline();
	tl.to(img, {duration: 6, scale: 1.1, ease: 'none'});
	return
}

function frame1() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
  tl
		.set('.fromTop', {y:50, opacity: 1})
		.set(["#shadow-wrapper-txt1b", "#shadow-wrapper-txt1a"], {opacity: 0})
		.call(animate_kenburns, ['#img1'], this, 'settingup')
		.to("#right-bar", {x:-728, duration: 0.5 }, 'settingup')
		.to(["#left-bar-blue","#left-bar-white"], {x:25, duration: 0.2 }, 'settingup+=0.3')

		.to("#logo", { opacity: 1, duration: 0.5}, 'txt1')
		.to("#txt1a", { y: 0}, 'txt1+=0.25')
		.to("#shadow-wrapper-txt1a", {opacity: 0.25, duration: 1.25}, 'txt1+=0.75')
		.to("#txt1b", { y: 0}, 'txt1+=0.5')
		.to("#shadow-wrapper-txt1b", {opacity: 0.25, duration: 1.25}, 'txt1+=1')
		.to("#txt1c", { opacity: 1}, 'txt1+=2')
	return tl;
};
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.set("#txt2a-crop", { transformOrigin: '0% 50%' })
		.set("#txt2a", { opacity: 1 })
		.to(["#left-bar-blue","#left-bar-white"], {x:748, duration: 0.5 }, 'start+=0.25')
		.to("#logo", {x:728, duration: 0.5 }, 'start+=0.25')
		.to("#img2", { x: -728, duration: 0.5}, 'start+=0.3')

		.to("#txt2a-crop", { width: 728, duration: 0.5 }, 'start+=0.25')
		.to("#txt2", { y:10, duration: 1 }, 'txt2-=0.5')
		.to("#txt2b", { y: 0 }, 'txt2-=0.25');
	return tl;
};
function frame3() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.set(["#img1","#txt1"], { opacity: 0 })
		.set("#txt2", { transformOrigin: '40px 40px' })
		.to("#txt2b", { opacity: 0}, 'start')

		.to(["#left-bar-blue","#left-bar-white"], {x:20, duration: 0.5 }, 'start+=0.25')
		.to("#txt2", { scale: 0.7, y: -12, duration: 0.5}, 'start+=0.3')
		.to("#img2", { x: 0, duration: 0.5}, 'start+=0.3')
		.to("#img3", { x: -728, duration: 0.5}, 'start+=0.3')
		
		.to("#txt3a", { y: 0 }, 'txt3+=0.3')
		.to("#txt3b", { y: 0 }, 'txt3+=0.45')
		.to("#legal-cta-button", { opacity: 1 }, 'txt3b-=0.25')
		
		.to("#cta-hover-wrapper", { opacity: 1, duration: 0.2 }, 'cta-=0.5')
		.to('#cta-button', { scaleX: "100%", duration: .5 }, 'cta-=0.5')
		.to("#cta-text", { opacity: 1 }, 'cta-=.25')

		.to(["#txt3a","#txt3b","#txt1a"], { opacity: 0 }, 'txt3a+=2')
		.to("#txt3d", { opacity: 1 }, 'txt3a+=2')
	return tl;
};

// Legal Overlay
var legalOverlayReveal = gsap.timeline({ paused: true, defaults: { duration: 0.25, ease: "power1.inOut" }});
	legalOverlayReveal.to('#legal-overlay', { right: 0 }, 'toggle');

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
  .add(frame2(), "+=2")
	.add(frame3(), "+=2")
	;
	return tl;
};


window.onload = function(e) {
  window.ad = new masterAnimation();
};
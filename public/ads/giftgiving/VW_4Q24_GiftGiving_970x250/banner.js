function frame1() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
  tl
		.set(['#paper-top','#paper-bottom','#tear-top','#tear-bottom'], { svgOrigin: "396 -84", scale: 1, rotation: 0.01, z: 0.1 })
		.set(["#txt1a","#txt1b"], { opacity: 1, y: 50, })
		.to(['#paper-top','#tear-top'], { rotation: 2, x: -40, y: -114}, 'start+=1')
		.to(['#paper-bottom','#tear-bottom'], { rotation: -2, x: 750, y: -10}, 'start+=1')
		.to("#txt1a", { y: 0 }, 'start+=1.1')
		.to("#txt1b", { y: 0 }, 'start+=1.3')
		.to("#txt1c", { opacity: 1 }, 'start+=2')
	return tl;
};
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.set(["#txt2a","#txt2b","#txt2c","#txt2d","#txt2e"], { opacity: 1, y: 50, })
		.set("#img2a", { opacity: 1 })
		.set("#img2b", { opacity: 1 })
		.to("#img1", { opacity: 0 }, 'txt1end')
		.to("#txt1", { opacity: 0 }, 'txt1end')
		.to("#img2a", { top: 0 }, 'txt2-=1')
		.to("#txt2a", { y: 0 }, 'txt2-=0.25')
		.to("#txt2b", { y: 0 }, 'txt2')
		.to("#txt2c", { y: 0 }, 'txt2+=0.1')

		.to(["#txt2a","#txt2b","#txt2c"], { opacity: 0 }, 'txt2c+=2')
		.to("#img2c", { y: "100%" }, 'txt2c+=1.9')
		.to("#img2b", { y: "100%" }, 'txt2c+=2')
		.to("#img2a", { top: "100%" }, 'txt2c+=2.25')
		.to("#txt2d", { y: 0 }, 'txt2c+=2.5')
		.to("#txt2e", { y: 0 }, 'txt2c+=2.75')
		return tl;
	};
function frame3() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.set(["#txt3a","#txt3b"], { opacity: 1, y: 50, })
		// .to(['#paper-top','#paper-bottom','#tear-top','#tear-bottom'], { rotation: 0, x: 0, y: 0 }, 'txt2end')
		.to("#gift-wrap", { opacity: 0 }, 'txt2end')
		.to("#blue-box", { opacity: 1 }, 'txt2end+=0.25')
		.to("#logo", { opacity: 1 }, 'txt2end+=0.5')
		.to("#txt3a", { y: 0 }, 'txt3-=0.25')
		.to("#txt3b", { y: 0 }, 'txt3')
		
		.to("#cta-hover-wrapper", { opacity: 1, duration: 0.2 }, 'cta')
		.to('#cta-button', { scaleX: "100%", duration: .5 }, 'cta')
		.to("#cta-text", { opacity: 1 }, 'cta+=0.25')
	return tl;
};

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
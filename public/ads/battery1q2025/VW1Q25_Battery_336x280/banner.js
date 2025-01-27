
function animate_kenburns(img) {
	gsap.set(img, {scale:1, rotation:0.01, z:0.1, transformOrigin: '80% 30%'})

	var tl = gsap.timeline();
	tl.to(img, {duration: 6, scale: 1.1, ease: 'none'});
	return
}

function frame1() {
	var tl = gsap.timeline({ defaults: { duration: 0.5, ease: "power1.inOut" }});
  tl
		.set('.fromTop', {y:34, opacity: 1})
		.set('#car-svg', {transformOrigin: '0 0',rotation:0.01, z:0.1,scale:0.86,x:201.5,y:-44.8, opacity: 1})
		.set('#car-polygon', {transformOrigin: '0 0', x: 235, y: -414})

		.to("#car-svg", {x: -38,y: 92, duration:2, ease: 'power3.out'},'start+=0.2')
		.to("#txt1-logo", { opacity: 1, duration: 0.5}, 'start+=0.7')
		.to("#txt1a", { y: 0}, 'txt1-=0.6')
		.to("#txt1b", { y: 0}, 'txt1-=0.4')
		.to("#txt1c", { y: 0}, 'txt1-=0.2')
	return tl;
};
function lightFlickering() {
	var tl = gsap.timeline({ defaults: { duration: 0.5, ease: "power1.inOut" }});
	tl
		.to("#img2", {opacity: 0,duration:0.08})
		.to("#img2", {opacity: 1,duration:0.08})
		.to("#img2", {opacity: 0,duration:0.08})
		.to("#img2", {opacity: 1,duration:0.08})
		.to("#img2", {opacity: 0.3,duration:1.25})
		.to("#img2", {opacity: 1,duration:1.25})
		.to("#img2", {opacity: 0.6,duration:0.75})
		.to("#img2", {opacity: 1,duration:0.75})
		.to("#img2", {opacity: 0.6,duration:0.4})
		.to("#img2", {opacity: 1,duration:0.4})
		.to("#img2", {opacity: 0.8,duration:0.25})
		.to("#img2", {opacity: 1,duration:0.25})
	return tl;
}
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 0.5, ease: "power1.inOut" }});
	tl
		.to('#txt1', { opacity: 0, duration: 0.25 }, 'start+=0.25')
		.to("#car-svg", {x:0,y:0,scale:1,duration:1},'start')
		.to("#car-polygon", { x: 0, y: 0, duration: 0.25}, 'start+=0.5')
		.call(lightFlickering, ['#img2'], this, 'start+=0.75')
		
		.to("#txt2a", { y: 0 }, 'txt2')
		.to("#txt2b", { y: 0 }, 'txt2+=0.2')
		.to("#txt2c", { y: 0 }, 'txt2+=0.4')
		.to("#txt2d", { y: 0 }, 'txt2+=0.6')
		.to("#txt2e", { opacity: 1 }, 'txt2+=1')
	return tl;
};

function frame3() {
	var tl = gsap.timeline({ defaults: { duration: 0.5, ease: "power1.inOut" }})
	tl
		.set("#txt3-logo-wrapper", { width: 0, opacity: 1 })
		.set("#img3", { opacity: 1 })

		.call(animate_kenburns, ['#img3'], this, 'start')
		.to('#txt3-logo-wrapper', { width: 300 }, 'start+=0.1')
		.to('#img3-wrapper', {left: 0}, 'start+=0.1')

		.to("#txt3a", { y: 0 }, 'txt3')
		.to("#txt3b", { y: 0 }, 'txt3+=0.2')
		.to("#txt3c", { y: 0 }, 'txt3+=0.4')
	return tl;
};

function frame4() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }})
	tl
		.to("#white-overlay", { opacity: 1 }, 'start')
		.to("#logo-end", {opacity: 1}, 'start+=0.5')
		.to("#tagline", {opacity: 1}, 'start+=0.75')

		.to("#cta-hover-wrapper", { opacity: 1, duration: 0.2 }, 'cta-=0.5')
		.to('#cta-button', { scaleX: "100%", duration: .5 }, 'cta-=0.5')
		.to("#cta-text", { opacity: 1 }, 'cta-=.25')
	return tl;
};

// Master Animation
function masterAnimation() { 
	var tl = gsap.timeline();
	tl
  .add(frame1())
  .add(frame2(), "+=1.5")
	.add(frame3(), "+=3")
	.add(frame4(), "+=3.5")
	;
	return tl;
};


window.onload = function(e) {
  window.ad = new masterAnimation();
};
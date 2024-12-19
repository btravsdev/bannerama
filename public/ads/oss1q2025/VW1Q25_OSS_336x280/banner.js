var img1 = document.getElementById('img1'),
	img2 = document.getElementById('img2'),
	phone = document.getElementById('phone-wrapper'),
	phoneShadow = document.getElementById('phone-shadow'),
	devices = document.getElementById('devices'),
	logo = document.getElementById('logo-horizontal'),
	txt1 = document.getElementById('txt1'),
	txt2 = document.getElementById('txt2'),
	txt3 = document.getElementById('txt3'),
	txt1a = document.getElementById('txt1a'),
	txt1b = document.getElementById('txt1b'),
	txt1c = document.getElementById('txt1c'),
	txt2a = document.getElementById('txt2a'),
	txt2b = document.getElementById('txt2b'),
	txt3a = document.getElementById('txt3a'),
	txt3b = document.getElementById('txt3b'),
	txt3c = document.getElementById('txt3c'),
	txt3d = document.getElementById('txt3d'),
	cta = document.getElementById('cta-hover-wrapper'),
	ctaCopy = document.getElementById('cta-text');

function frame1() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
  tl
		.set(phone, { transformOrigin: '0 0', rotation: -19, y: 81, opacity: 1 })
		.set(".raising-text", { top: 31 })
		.set([txt1,txt3], { opacity: 1 }) 
		.to(txt1a, { top: 0 }, 'txt1+=0.5')
		.to(txt1b, { top: 0 }, 'txt1+=.75')
		.to(txt2, { x: -130 }, 'txt1+=1.25')
		.to(phone, { x: -169 }, 'txt1+=1.25')
	return tl;
};
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.to(txt2, { x: -467 }, 'txt1end+=0.1')
		.to(phoneShadow, { opacity: 0 }, 'txt1end+=0.1')
		.to(devices, { opacity: 1, duration: 0.25 }, 'txt1end+=0.1')
		.to(phone, { scale: 0.41, x: 13, y: 152, rotation: 0 }, 'txt1end+=0.1')
		
		.to(txt2a, { top: 0 }, 'txt2')
		.to(txt2b, { top: 0 }, 'txt2+=0.25')
	return tl;
};
function frame3() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl.set(img2, { opacity: 1 })
		.set(txt1, { opacity: 0 })
		.to(txt2, { x: -803 }, 'txt2end')
		
		.to(txt3a, { top: 0 }, 'txt3')
		.to(txt3b, { top: 0 }, 'txt3+=0.25')
		// .to(txt3c, { top: 0 }, 'txt3+=0.5')
		// .to(txt3d, { top: 0 }, 'txt3+=0.75')
	return tl;
};
function frame4() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.out" }});
	tl
	.set('#cta-button', { scaleX: 0 })
	.to("#blue", { width: "100%" }, 'txt3end')

	.to(cta, { opacity: 1, duration: 0.2 }, 'txt4+=0.6')
	.to('#cta-button', { scaleX: "100%", duration: .5 }, 'txt4+=0.6')
	.to(ctaCopy, { opacity: 1 }, 'txt4+=0.8');
	return tl;
};

// function reset() {
// 	var tl = gsap.timeline({ defaults: { duration: 0.5, ease: "power1.inOut" }});
// 	tl.to([txt2a,txt2b,txt2c,txt2d,cta,legalCta], { opacity: 0 }, 'reset')
// 		.to(img1Wrap, { opacity: 1 }, 'reset+=0.2')
// 	return tl;
// };


// Master Animation
function masterAnimation() { 
	var tl = gsap.timeline();
	tl
  .add(frame1())
  .add(frame2(), "+=3")
  .add(frame3(), "+=3")
  .add(frame4(), "+=3")
	;
	return tl;
};

window.onload = function(e) {
  window.ad = new masterAnimation();
};
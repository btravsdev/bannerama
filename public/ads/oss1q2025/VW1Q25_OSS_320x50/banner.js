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
	txt3e = document.getElementById('txt3e'),
	cta = document.getElementById('cta-hover-wrapper'),
	ctaCopy = document.getElementById('cta-text');

function frame1() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
  tl
		.set(phone, { transformOrigin: '0 0', scale: 0.58, rotation: -19, x: 419, opacity: 1 })
		.set(txt1a, { transformOrigin: '0 0', rotation: 0.01, })
		.set('.fromTop', {y:30})
		.set([txt1,txt2,txt3,"#txt2a"], { opacity: 1 }) 
		.call(function() {
			gsap.to(img1, { y: -45, duration: 5, ease: "none" })
		})
		.to(phone, { x: 183 }, 'txt1+=1')
		.to(logo, { opacity: 1 }, 'txt1+=1.75')
		.to(txt1a, { y: 0 }, 'txt1+=0.1')
	return tl;
};
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.to(txt1, { opacity: 0 }, 'txt1end+=0.1')
		.to([img1,txt1], { x:"-100%" }, 'txt2end+=0.1')
		.to(logo, { opacity: 0 }, 'txt2end+=0.1')
		.to(phoneShadow, { opacity: 0 }, 'txt1end+=0.4')
		.to(phone, { scale: 0.36, x: 212, y: 6, rotation: 0 }, 'txt1end+=1')
		.to(devices, { left: 189, opacity: 1, scale: 0.9, duration: 0.5 }, 'txt1end+=1.2')
		
		.to(txt2a, { y: 0 }, 'txt2')
	return tl;
};
function frame3() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.set(txt1, { opacity: 0 })
		.to(txt2, { opacity: 0, duration: 1 }, 'txt2end')
		.to(txt2a, { x:"-100%" }, 'txt2end')
		.to(img2, { x: "-100%" }, 'txt2end+=0.1')
		
		.to(txt3a, { y: 0 }, 'txt3')
	return tl;
};
function frame4() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.out" }});
	tl
	.set('#cta-button', { scaleX: 0 })
	.to(txt3a, { x:"-100%" }, 'txt3end')
	.to("#blue", { width: "100%" }, 'txt3end')

	.to(cta, { opacity: 1, duration: 0.2 }, 'txt4+=0.6')
	.to('#cta-button', { scaleX: "100%", duration: .5 }, 'txt4+=0.6')
	.to(ctaCopy, { opacity: 1 }, 'txt4+=0.8');
	return tl;
};


// Master Animation
function masterAnimation() { 
	var tl = gsap.timeline();
	tl
  .add(frame1())
  .add(frame2(), "+=2")
  .add(frame3(), "+=3")
  .add(frame4(), "+=3")
	;
	return tl;
};

window.onload = function(e) {
  window.ad = new masterAnimation();
};
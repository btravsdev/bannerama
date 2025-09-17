var 
	bgWrap = document.getElementById('bg-wrap'),
	bg = document.getElementById('bg'),
	engine = document.getElementById('engine'),
	engineWrapInner = document.getElementById('engine-wrap-inner'),
	logo = document.getElementById('logo'),
	txt1a = document.getElementById('txt1a'),
	txt1b = document.getElementById('txt1b'),
	txt1c = document.getElementById('txt1c'),
	txt1d = document.getElementById('txt1d'),
	criticalpowera = document.getElementById('criticalpowera'),
	criticalpowerb = document.getElementById('criticalpowerb'),
	criticalpowerbWrap = document.getElementById('criticalpowerb-wrap'),
	criticalpowerc = document.getElementById('criticalpowerc'),
	criticalpowercWrap = document.getElementById('criticalpowerc-wrap'),
	cta = document.getElementById('cta-button'),
	ctaText = document.getElementById('cta-text');

function animate_kenburns(img) {	
	var tl = gsap.timeline();
	tl.to(img, {duration: 6, scale: 1.05, ease: 'none'});
	return
}

function frame1() {
	var tl = gsap.timeline({ defaults: { duration: 1, ease: "power1.out" }});
  tl
		.set(engine, {scale:1, rotation:0.01, z:0.1, transformOrigin: '50% 50%'})
		.set('.hide', { y: 40 })
		.set(engineWrapInner, { x: 170 })
		.set(criticalpowera, { scale: 0.5 })
		.set('#txt1, #txt2', { opacity: 1 })
		.to(bgWrap, { y: 15, x: 15, width: 270, height: 220, duration: 1}, 'txt1')
		.to(bg, { y: -15, x: -15, duration: 1}, 'txt1')
		.to(txt1a, { y: 0 }, 'txt1+=.5')
		.to(txt1b, { y: 0 }, 'txt1+=.75')
		.to(txt1c, { y: 0 }, 'txt1+=1.75')
		.to(txt1d, { y: 0 }, 'txt1+=2')
	return tl;
};
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 1, ease: "power1.out" }});
	tl
		.to("#txt1", { opacity: 0 }, 'txt1end')
		.call(animate_kenburns, [engine])
		.to('#txt1', { opacity: 0 }, 'txt1end')
		.to(engineWrapInner, { x: 0 }, 'txt1end+=0.25')
	
		.to(criticalpowera, { opacity: 1, scale: 1 }, 'txt2+=0.25')
		.to(criticalpowerb, { y: 0 }, 'txt2+=0.35')
		.to(criticalpowerc, { y: 0 }, 'txt2+=0.45')
		.to(cta, { opacity: 1 }, 'txt2+=1.25')
		.to(ctaText, { y: 0 }, 'txt2+=1.4')
	return tl;
};

function reset() {
	var tl = gsap.timeline({ defaults: { duration: 1, ease: "power1.inOut" }});
	tl.to([txt2,cta,criticalpowera], { opacity: 0 }, 'reset')
		.to(bgWrap, { y: 0, x: 0, width: 300, height: 250}, 'reset')
		.to(bg, { y: 0, x: 0}, 'reset')
	return tl;
};


// Master Animation
function masterAnimation() { 
	var tl = gsap.timeline();
	tl
  .add(frame1(), "+=2")
  .add(frame2(), "+=2")
	.add(reset(), "+=2")
	.add(frame1())
	.add(frame2(), "+=2")
	;
	return tl;
};

window.onload = function(e) {
  window.ad = new masterAnimation();
};
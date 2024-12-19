function drawLines() {
	// get length of line-main
	var lengthMain = document.getElementById('line-main').getTotalLength();
	var length2 = document.getElementById('line-2').getTotalLength();
	var length3 = document.getElementById('line-3').getTotalLength();	
	var tl = gsap.timeline({defaults: {duration: 0.75, ease: 'none'}});
	tl
	
	//set stroke-dasharray to length
	.set('#line-main', {strokeDasharray: lengthMain, strokeDashoffset: lengthMain})
	.set('#line-2', {strokeDasharray: length2, strokeDashoffset: length2})
	.set('#line-3', {strokeDasharray: length3, strokeDashoffset: length3})
	//make svg opaque
	.set(['#the', '#road', '#youre','#on'], {opacity: 0})
	.set('#theroadyoureon', {opacity: 1})
	// //animate stroke-dashoffset to 0
	.to('#line-main', {strokeDashoffset: 0, duration: 1.2}, 'line')
	.to('#line-2', {strokeDashoffset: 0, duration: 0.4}, 'line+=0.01')
	.to('#line-3', {strokeDashoffset: 0, duration: 0.4}, 'line+=0.02')
	
	.to('#the', {opacity: 1}, 'type-=0.5')
	.to('#road', {opacity: 1}, 'type-=0.5')
	.to('#on', {opacity: 1}, 'type-=0.35')
	.to('#youre', {opacity: 1}, 'type-=0.35')
	return tl;
}

function animate_kenburns(img) {
	gsap.set(img, {scale:1, rotation:0.01, z:0.1, transformOrigin: '50% 50%'})

	var tl = gsap.timeline();
	tl.to(img, {duration: 6, scale: 1.1, ease: 'none'});
	return
}

function frame1() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
  tl
		.set('.fromTop', {y:30, opacity: 1})
		.call(animate_kenburns, ['#img1'], this, 'settingup')
		.to("#right-bar", {x:-320, duration: 0.5 }, 'settingup')
		.to(["#left-bar-blue","#left-bar-white"], {x:10, duration: 0.2 }, 'settingup+=0.3')

		.to("#logo", { opacity: 1, duration: 0.5}, 'txt1')
		.to("#txt1a", { y: 0}, 'txt1+=0.25')
		.to("#txt1b", { y: 0}, 'txt1+=0.5')
	return tl;
};
function frame2() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }});
	tl
		.to('#txt1', { opacity: 0, duration: 0.25 }, 'start')
		.to(["#left-bar-blue","#left-bar-white"], {x:330, duration: 0.5 }, 'start+=0.25')
		.to("#logo2-wrap", { width: 330, duration: 0.5}, 'start+=0.25')
		.to("#img2", { x: -320, duration: 0.5}, 'start+=0.3')

		.to("#txt2a", { y: 0 }, 'txt2')
		.to("#txt2b", { y: 0 }, 'txt2+=0.25')
		.to("#txt2c", { y: 0 }, 'txt2+=0.5')
	return tl;
};

function frame3() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }})
	tl
		.set("#img3", { opacity: 1 })
		.set("#img1", { opacity: 0 })
		.call(animate_kenburns, ['#img3'], this, 'start')
		.to('#txt2', { opacity: 0 }, 'start+=0.1')
		.to(["#left-bar-blue","#left-bar-white"], {x:10, duration: 0.5 }, 'start+=0.25')
		.to("#logo2-wrap", { width: 10, duration: 0.5}, 'start+=0.25')
		.to("#img2", { x: 0, duration: 0.5}, 'start+=0.3')

		.to("#txt3a", { y: 0 }, 'txt3')
		.to("#txt3b", { y: 0 }, 'txt3+=0.25')
	return tl;
};

function frame4() {
	var tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power1.inOut" }})
	tl
		.to(["#txt3", "#logo"], { opacity: 0 }, 'start')
		.to(["#left-bar-blue","#left-bar-white"], {x:0, duration: 0.2 }, 'start')
		.to("#right-bar", {x:0, duration: 0.5 }, 'start')
		.to("#img3", { opacity: 0, duration: 0.5}, 'start')
		.call(drawLines)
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
  .add(frame2(), "+=2")
	.add(frame3(), "+=2")
	.add(frame4(), "+=2")
	;
	return tl;
};


window.onload = function(e) {
  window.ad = new masterAnimation();
};
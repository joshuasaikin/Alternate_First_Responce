//Before
$(".p2 , .info , .continue3 , .begin , .a , .b , .c , .d , .e , .f ,.g ,.h ,.i , .pol , .po , .ch , .a1 , .b1 , .c1 , .d1 .e1 , .f1 , .g1 , .h1 , .i1 , .a2 , .b2 , .c2 , .d2 , .e2 , .f2 ,.g2 ,.h2 ,.i2 , .rem , .hello1 , .hello3 , .hello3 , .title , .title , .titlea , .titleb ,  .rep , .gdet , .bdet , .next , .sella").hide(0);
$(".intro").delay(300).show(3000); //omitted slideDown(3000)

//PLAY
$(".start").mouseenter(function() {
  $(".start").css("opacity", "0.3");
});
$(".start").mouseleave(function() {
  $(".start").css("opacity", "1");
});
$(".start").click(function() {
  $(".intro").hide();
  $(".info").delay(500).slideDown(5000);
  $(".statichome").pause();
});

//EJECT
$(".eject").mouseenter(function() {
  $(".eject").css("opacity", "0.3");
});
$(".eject").mouseleave(function() {
  $(".eject").css("opacity", "1");
  $(".feject").hide();
});
$(".eject").click(function() {
  $(".feject").show();
});


//Continue to Instructions
$(".continue").mouseenter(function() {
  $(".continue").css("opacity", "0.3");
});
$(".continue").mouseleave(function() {
  $(".continue").css("opacity", "1");
});
$(".continue").click(function() {
  $(".info").hide();
  $(".info2").delay(500).slideDown(5000);
});

//Threat
$(".continue2").mouseenter(function() {
  $(".continue2").css("opacity", "0.3");
});
$(".continue2").mouseleave(function() {
  $(".continue2").css("opacity", "1");
});
$(".continue2").click(function() {
  $(".info2").hide();
  $(".quick").show();
  $(".a").delay(1000).show(0);
  $(".b").delay(3000).show(0);
  $(".c").delay(9000).show(0);
  $(".d").delay(15000).show(0);
  $(".e").delay(21000).show(0);
  $(".f").delay(26000).show(0);
  $(".quick").delay(30000).slideUp(100);
  $(".believe").delay(30500).slideDown(6000);
});


//Begin Assesment   
$(".continue4").mouseenter(function() {
  $(".continue4").css("opacity", "0.3");
});
$(".continue4").mouseleave(function() {
  $(".continue4").css("opacity", "1");
});
$(".continue4").click(function() {
  $(".believe").hide();
  $(".begin").slideDown(7000);


});





//p1-----------------------------------------------------------------------

$(".continue44").click(function() {
  $(".begin").hide();
  $(".sell").show();
  $(".aa").delay(1000).show(0);
  $(".a1").delay(2500).fadeIn(500);
  $(".b1").delay(4400).fadeIn(500);
  $(".sel1 , .sel2").delay(7500).show(5);
  $(".hello1").delay(7600).show(5);
  $(".rem").delay(7900).show(5);
});

$(".sel1").click(function() {
  $(".sel1 , .sel2 , .rem").hide();
  $(".c1").delay(0).fadeIn(500);
  $(".d1").delay(3000).fadeIn(500);
  $(".sel3 , .sel4").delay(6500).show(5);
  $(".rem").delay(7000).show(5);
});


$(".sel2").click(function() {
  $(".sel1 , .sel2 , .rem").hide();
  $(".c2").delay(0).fadeIn(500);
  $(".d2").delay(3000).fadeIn(500);
  $(".sel3 , .sel4").delay(6000).show(5);
  $(".rem").delay(6400).show(5);
});


$(".sel3").click(function() {
  $(".sel3 , .sel4 , .rem").hide();
  $(".e1").delay(0).fadeIn(500);
  $(".f1").delay(3000).fadeIn(500);
  $(".g1").delay(7000).fadeIn(500);
  $(".sel5 , .sel6").delay(9500).show(5);
  $(".rem").delay(9900).show(5);
});


$(".sel4").click(function() {
  $(".sel3 , .sel4 , .rem").hide();
  $(".e2").delay(0).fadeIn(500);
  $(".fg2").delay(3000).fadeIn(500);
  $(".sel5 , .sel6").delay(6500).show(5);
  $(".rem").delay(6900).show(5);
});


$(".sel5").click(function() {
  $(".sel5 , .sel6 , .rem").hide();
  $(".h1").delay(0).fadeIn(500);
  $(".i1").delay(3400).fadeIn(500);
  $(".fin1 , .fin1a").delay(7000).show(5);
  $(".rema").delay(7500).show(5);
});

$(".sel6").click(function() {
  $(".sel5 , .sel6 , .rem").hide();
  $(".h2").delay(0).fadeIn(500);
  $(".i2").delay(3400).fadeIn(500);
  $(".fin1 , .fin1a").delay(7000).show(5);
  $(".rema").delay(8000).show(5);
});

//the fin is for selecting to Send Help or Send Art

//p1a
$(".fin1").click(function() {
  $(".fin1 , .fin1a , .pol , .po , .hello1 , .rem , .rema , .tile , .titlea").hide();
  $(".title1").delay(500).show(5);
  $(".r1").delay(2500).show(5);
  $(".r2").delay(6000).show(5);
  $(".r3").delay(9500).show(5);
  $(".r4").delay(14500).show(5);
  $(".r5").delay(19500).show(5);
  $(".r6").delay(24500).show(5);
  $(".r7").delay(27500).show(5);
  $(".n1").delay(27500).show(5);
});


//p1b
$(".fin1a").click(function() {
  $(".fin1 , .fin1a , .pol , .po , .hello1 , .rem , .rema , .tile , .titlea").hide();
  $(".title1").delay(500).show(5);
  $(".r1a").delay(2500).show(5);
  $(".r2a").delay(6000).show(5);
  $(".r3a").delay(9500).show(5);
  $(".r4a").delay(14500).show(5);
  $(".r5a").delay(19500).show(5);
  $(".r6a").delay(28500).show(5);
  $(".r7a").delay(30000).show(5);
  $(".n1").delay(30000).show(5);
});



//p2-----------------------------------------------------------------------
$(".n1").click(function() {
  $(".rep , .gdet , .bdet , .n1 , .title, .titlea").hide();
  $(".sella").show();
  $(".hello2").hide();
  $(".bb").delay(1000).show(0);
  $(".a2").delay(2500).fadeIn(500);
  $(".b2").delay(4400).fadeIn(500);
  $(".sel1a , .sel2a , .hello2").delay(7500).show(5);
  $(".hello2").delay(7600).show(5);
  $(".rem").delay(7900).show(5);
});


$(".sel1a").click(function() {
  $(".sel1a , .sel2a , .rem").hide();
  $(".c2a").delay(0).fadeIn(500);
  $(".d2a").delay(3000).fadeIn(500);
  $(".sel3a , .sel4a , .hello2").delay(6500).show(5);
  $(".rem").delay(7000).show(5);
});


$(".sel2a").click(function() {
  $(".sel1a , .sel2a , .rem").hide();
  $(".c2b").delay(0).fadeIn(500);
  $(".d2b").delay(3000).fadeIn(500);
  $(".sel3a , .sel4a").delay(6000).show(5);
  $(".rem").delay(6400).show(5);
});


$(".sel3a").click(function() {
  $(".sel3a , .sel4a , .rem").hide();
  $(".e1a").delay(0).fadeIn(500);
  $(".f1a").delay(3000).fadeIn(500);
  $(".g1a").delay(7000).fadeIn(500);
  $(".sel5a , .sel6a").delay(9500).show(5);
  $(".rem").delay(9900).show(5);
});


$(".sel4a").click(function() {
  $(".sel3a , .sel4a , .rem").hide();
  $(".e2a").delay(0).fadeIn(500);
  $(".f2a").delay(3000).fadeIn(500);
  $(".sel5a , .sel6a").delay(6500).show(5);
  $(".rem").delay(6900).show(5);
});


$(".sel5a").click(function() {
  $(".sel5a , .sel6a , .rem").hide();
  $(".h1a").delay(0).fadeIn(500);
  $(".i1a").delay(3400).fadeIn(500);
  $(".fin2 , .fin2a").delay(7000).show(5);
  $(".rema").delay(7500).show(5);
});

$(".sel6a").click(function() {
  $(".sel5a , .sel6a , .rem").hide();
  $(".h2a").delay(0).fadeIn(500);
  $(".i2a").delay(3400).fadeIn(500);
  $(".fin2 , .fin2a").delay(7000).show(5);
  $(".rema").delay(8000).show(5);
});

//p2a
$(".fin2").click(function() {
  $(".fin2 , .fin2a , .pol , .po , .hello1 , .hello2 , .rem , .rema").hide();
  $(".titlea").delay(500).show(5);
  $(".r11").delay(2500).show(5);
  $(".r12").delay(6000).show(5);
  $(".r13").delay(9500).show(5);
  $(".r14").delay(14500).show(5);
  $(".r15").delay(19500).show(5);
  $(".r16").delay(24500).show(5);
  $(".r17").delay(27500).show(5);
  $(".n2").delay(27500).show(5);
});


//p2b
$(".fin2a").click(function() {
  $(".fin2 , .fin2a , .pol , .po , .hello1 , .hello2 , .rem , .rema").hide();
  $(".titlea").delay(500).show(5);
  $(".r11a").delay(2500).show(5);
  $(".r12a").delay(6000).show(5);
  $(".r13a").delay(9500).show(5);
  $(".r14a").delay(14500).show(5);
  $(".r15a").delay(19500).show(5);
  $(".r16a").delay(24500).show(5);
  $(".r17a").delay(28000).show(5);
  $(".n2").delay(28000).show(5);
});



//p3-----------------------------------------------------------------
$(".n2").click(function() {
  $(".rep , .gdet , .bdet , .n2 , .title, .titlea").hide();
  $(".begin").hide();
  $(".sellb").show();
  $(".cc").delay(1000).show(0);
  $(".a1b").delay(2500).fadeIn(500);
  $(".b1b").delay(4400).fadeIn(500);
  $(".sel1b , .sel2b").delay(7500).show(5);
  $(".hello3").delay(7600).show(5);
  $(".rem").delay(7900).show(5);
});


$(".sel1b").click(function() {
  $(".sel1b , .sel2b , .rem").hide();
  $(".c1b").delay(0).fadeIn(500);
  $(".d1b").delay(3000).fadeIn(500);
  $(".sel3b , .sel4b").delay(6500).show(5);
  $(".rem").delay(7000).show(5);
});


$(".sel2b").click(function() {
  $(".sel1b , .sel2b , .rem").hide();
  $(".c2b").delay(0).fadeIn(500);
  $(".d2b").delay(3000).fadeIn(500);
  $(".sel3b , .sel4b").delay(6000).show(5);
  $(".rem").delay(6400).show(5);
});


$(".sel3b").click(function() {
  $(".sel3b , .sel4b , .rem").hide();
  $(".e1b").delay(0).fadeIn(500);
  $(".f1b").delay(3000).fadeIn(500);
  $(".sel5b , .sel6b").delay(6500).show(5);
  $(".rem").delay(6900).show(5);
});


$(".sel4b").click(function() {
  $(".sel3b , .sel4b , .rem").hide();
  $(".e2b").delay(0).fadeIn(500);
  $(".f2b").delay(3000).fadeIn(500);
  $(".sel5b , .sel6b").delay(6500).show(5);
  $(".rem").delay(6900).show(5);
});


$(".sel5b").click(function() {
  $(".sel5b , .sel6b , .rem").hide();
  $(".h1b").delay(0).fadeIn(500);
  $(".i1b").delay(3400).fadeIn(500);
  $(".fin3 , .fin3a").delay(7000).show(5);
  $(".rema").delay(7500).show(5);
});

$(".sel6b").click(function() {
  $(".sel5b , .sel6b , .rem").hide();
  $(".h2b").delay(0).fadeIn(500);
  $(".i2b").delay(3400).fadeIn(500);
  $(".fin3 , .fin3a").delay(7000).show(5);
  $(".rema").delay(8000).show(5);
});

//p3a
$(".fin3").click(function() {
  $(".fin3 , .fin3a , .pol , .po , .hello3 , .rem , .rema").hide();
  $(".titleb").delay(500).show(5);
  $(".r21").delay(2500).show(5);
  $(".r22").delay(6000).show(5);
  $(".r23").delay(9500).show(5);
  $(".r24").delay(14500).show(5);
  $(".r25").delay(19500).show(5);
  $(".r26").delay(24500).show(5);
  $(".r27").delay(27500).show(5);
  $(".n3").delay(27500).show(5);
});

//p3b
$(".fin3a").click(function() {
  $(".fin3 , .fin3a , .pol , .po , .hello3 , .rem , .rema").hide();
  $(".titleb").delay(500).show(5);
  $(".r21a").delay(2500).show(5);
  $(".r22a").delay(6000).show(5);
  $(".r23a").delay(9500).show(5);
  $(".r24a").delay(14500).show(5);
  $(".r25a").delay(19500).show(5);
  $(".r26a").delay(28500).show(5);
  $(".r27a").delay(30000).show(5);
  $(".n3").delay(30000).show(5);
});

$(".n3").click(function() {
  $(".fin3 , .fin3a , .pol , .po , .hello3 , .rem , .rema , .rep , .gdet , .bdet , .n2 , .n3 , .title, .titlea , .titleb").hide();
  $(".end").delay(500).slideDown(9000);
});


$(".end7").click(function() {
  $(".end").hide();
  $(".intro").delay(500).show(3000);
});



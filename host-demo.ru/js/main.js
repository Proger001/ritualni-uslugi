
let select= function() {
	let selectIcon = document.querySelectorAll('.select_icon');
	let selectItem = document.querySelectorAll('.select_item');
	let selectminus = document.querySelectorAll('.minus');
	let selectlentminus = document.querySelectorAll('.minus1');
	let selectvenokminus = document.querySelectorAll('.minus2');
	let selectvenokminus2 = document.querySelectorAll('.minus3');

	selectItem.forEach(item =>{
		item.addEventListener('click', selectChoose)
	})


   selectminus.forEach(item =>{
		item.addEventListener('click', jnjel)
	})

   selectlentminus.forEach(item =>{
		item.addEventListener('click', jnjel1)
	})
selectvenokminus.forEach(item =>{
		item.addEventListener('click', jnjel2)
	})

selectvenokminus2.forEach(item =>{
		item.addEventListener('click', jnjel3)
	})


function selectChoose(){
	this.parentElement.style.display="none"
	let blk = this.parentElement.id;

if (blk == 'brig') {
document.getElementById('brig').style.display="none"
		if (this.id == '0') {
			document.getElementById('brigab').style.display='none';
			document.getElementById('briga').style.display='none';
			document.getElementById('sumbrig').innerText='0';
	}else{
		
		document.getElementById('brigab').style.display='block';
			document.getElementById('briga').style.display='flex';
		document.getElementById('brigsum').innerHTML=this.innerHTML;
		document.getElementById('sumbrig').innerText=this.id;
		document.getElementById('brigsum').innerHTML=this.innerHTML;
	}
  }


	if (blk == 'krestik') {
		document.getElementById('krestik').style.display="none"

		if (this.id == '0') {
			document.getElementById('krestparb').style.display='none';
			document.getElementById('krestpar').style.display='none';
			document.getElementById('sumkrest').innerText='0';
	}else{
		document.getElementById('krestparb').style.display='block';
			document.getElementById('krestpar').style.display='flex';
		document.getElementById('krestsum').innerHTML=this.innerHTML;
		document.getElementById('sumkrest').innerText=this.id;
		document.getElementById('krestsum').innerHTML=this.innerHTML;
	}
  }

	if (blk == 'tablich') {
		document.getElementById('krestik').style.display="none"

		if (this.id == '0') {
			
			document.getElementById('tabpar').style.display='none';
			document.getElementById('sumtab').innerText='0';
	}else{
			document.getElementById('tabpar').style.display='flex';
		document.getElementById('tabsum').innerHTML=this.innerHTML;
		document.getElementById('sumtab').innerText=this.id;
		document.getElementById('tabsum').innerHTML=this.innerHTML;
	}
  }



	if (blk == 'grob') {
		document.getElementById('grob').style.display="none"

		if (this.id == '0') {
			document.getElementById('grobb').style.display='none';
			document.getElementById('grobpar').style.display='none';
			document.getElementById('sumgroba').innerText='0';
	}else{
		document.getElementById('grobb').style.display='block';
			document.getElementById('grobpar').style.display='flex';
		document.getElementById('grobsum').innerHTML=this.innerHTML;
		document.getElementById('sumgroba').innerText=this.id;
		document.getElementById('grobsum').innerHTML=this.innerHTML;
	}
  }
	if (blk == 'kompoz') {
		document.getElementById('kompoz').style.display="none"
		if (this.id == '0') {
			document.getElementById('kompozparb').style.display='none';
			document.getElementById('kompozpar').style.display='none';
			document.getElementById('sumkompoza').innerText='0';
	}else{
		document.getElementById('kompozparb').style.display='block';
			document.getElementById('kompozpar').style.display='flex';
		document.getElementById('kompozsum').innerHTML=this.innerHTML;
		document.getElementById('sumkompoza').innerText=this.id;
		document.getElementById('kompozsum').innerHTML=this.innerHTML;
	}
  }

if (blk == 'vntobivk') {
document.getElementById('vntobivk').style.display="none"
		if (this.id == '0') {
			document.getElementById('obivkparb').style.display='none';
			document.getElementById('obivkpar').style.display='none';
			document.getElementById('sumobivk').innerText='0';
	}else{
		document.getElementById('obivkparb').style.display='block';
			document.getElementById('obivkpar').style.display='flex';
		document.getElementById('obivksum').innerHTML=this.innerHTML;
		document.getElementById('sumobivk').innerText=this.id;
		document.getElementById('obivksum').innerHTML=this.innerHTML;
	}
  }

var odejdselcaunt = document.getElementById('odejdcont').children.length;


for (var i = 0; i < odejdselcaunt; i++) {
if (blk == 'odejda'+i) {
		if (this.id == '0') {
			document.getElementById('odejd'+i).style.display='none';
			document.getElementById('sumodejd'+i).innerText='0';
	}else{
		document.getElementById('odejdsumcont').style.display='block';
		document.getElementById('odejd'+i).style.display='flex';
		document.getElementById('odejdsum'+i).innerHTML=this.innerHTML;
		document.getElementById('sumodejd'+i).innerText=this.id;
		document.getElementById('odejdsum'+i).innerHTML=this.innerHTML;
	}
	var an =0;
for (var i = 0; i < odejdselcaunt; i++) {
	if (document.getElementById('odejd'+i).style.display=="none") {

	}else{
		var an = 1;
	}
}
if(an){
	document.getElementById('odejdsumcontb').style.display='block';
}else{
	document.getElementById('odejdsumcontb').style.display='none';
}
}


}

var lentaselcaunt = document.getElementById('lentcont').children.length;

for (var i = 0; i < lentaselcaunt; i++) {

if (blk == 'lenta'+i) {
		if (this.id == '0') {
			document.getElementById('lent'+i).style.display='none';
			document.getElementById('sumlent'+i).innerText='0';
	}else{
		document.getElementById('lentsumcont').style.display='block';
		document.getElementById('lent'+i).style.display='flex';
		document.getElementById('lentsum'+i).innerHTML=this.innerHTML;
		document.getElementById('sumlent'+i).innerText=this.id;
		document.getElementById('lentsum'+i).innerHTML=this.innerHTML;
	}

	var am =0;
for (var i = 0; i < lentaselcaunt; i++) {
	if (document.getElementById('lent'+i).style.display=="none") {

	}else{
		var am = 1;
	}
}
if(am){
	document.getElementById('lentsumcontb').style.display='block';
}else{
	document.getElementById('lentsumcontb').style.display='none';
}
}

}

var venokcaunt = document.getElementById('venokcont').children.length;

for (var i = 0; i < venokcaunt; i++) {

if (blk == 'venok'+i) {
		if (this.id == '0') {
			document.getElementById('venokk'+i).style.display='none';
			document.getElementById('sumvenok'+i).innerText='0';
	}else{
		document.getElementById('venoksumcont').style.display='block';
		document.getElementById('venokk'+i).style.display='flex';
		document.getElementById('venoksum'+i).innerHTML=this.innerHTML;
		document.getElementById('sumvenok'+i).innerText=this.id;
		document.getElementById('venoksum'+i).innerHTML=this.innerHTML;
	}


		var av =0;
for (var i = 0; i < venokcaunt; i++) {
	if (document.getElementById('venokk'+i).style.display=="none") {

	}else{
		var av = 1;
	}
}
if(av){
	document.getElementById('venoksumcontb').style.display='block';
}else{
	
document.getElementById('venoksumcontb').style.display='none';
}
}

}
var perevozcaunt = document.getElementById('perevozka').children.length;

for (var i = 0; i < perevozcaunt; i++) {

if (blk == 'perevoz'+i) {
		if (this.id == '0') {

			document.getElementById('perevozsumcontb').style.display='none';
			document.getElementById('perev'+i).style.display='none';
			document.getElementById('perev'+i).style.display='none';
			document.getElementById('sumpere'+i).innerText='0';
	}else{
		
		document.getElementById('perevozsumcontb').style.display='block';
		document.getElementById('perevozsumcont').style.display='block';
		document.getElementById('perev'+i).style.display='flex';
		document.getElementById('peresum'+i).innerHTML=this.innerHTML;
		document.getElementById('sumpere'+i).innerText=this.id;
		document.getElementById('peresum'+i).innerHTML=this.innerHTML;
	}


}

}







	let text = this.innerHTML, 
	select = this.closest('.select'),
	curentText = this.closest('.select').querySelector('.select_curent');
	curentText.innerHTML= text;
	select.classList.remove('is-active')
calcc()
zal()
}




function jnjel(){
	var odejdselcaunt = document.getElementById('odejdcont').children.length;
for (var i = 1; i <= selectminus.length; i++) {
	if (document.getElementById('odejdcont').children[i].children[0].children[2].id==this.id){
		document.getElementById('odejdcont').children[i].style.display="none";
		document.getElementById("odejd"+i).style.display='none';
		document.getElementById('sumodejd'+i).innerText='0';
	}
}


	var an =0;
for (var i = 0; i < odejdselcaunt; i++) {
	if (document.getElementById('odejd'+i).style.display=="none") {

	}else{
		var an = 1;
	}
}
if(an){
	document.getElementById('odejdsumcontb').style.display='block';
}else{
	document.getElementById('odejdsumcontb').style.display='none';
}


calcc()

zal()
}

function jnjel1(){
	var lentaselcaunt = document.getElementById('lentcont').children.length;
for (var i = 1; i <= selectlentminus.length; i++) {
	if (document.getElementById('lentcont').children[i].children[0].children[2].id==this.id){
		document.getElementById('lentcont').children[i].style.display="none";
		document.getElementById("lent"+i).style.display='none';
		document.getElementById('sumlent'+i).innerText='0';
	}
}


	var am =0;
for (var i = 0; i < lentaselcaunt; i++) {
	if (document.getElementById('lent'+i).style.display=="none") {

	}else{
		var am = 1;
	}
}
if(am){
	document.getElementById('lentsumcontb').style.display='block';
}else{
	document.getElementById('lentsumcontb').style.display='none';
}

calcc()


zal()

}

function jnjel2(){
	var venokcaunt = document.getElementById('venoksumcont').children.length;
for (var i = 1; i <= selectvenokminus.length; i++) {
	if (document.getElementById('venokcont').children[i].children[0].children[2].id==this.id){
		document.getElementById('venokcont').children[i].style.display="none";
		document.getElementById("venokk"+i).style.display='none';
		document.getElementById('sumvenok'+i).innerText='0';
	}
}

		var av =0;
for (var i = 0; i < venokcaunt; i++) {
	if (document.getElementById('venokk'+i).style.display=="none") {

	}else{
		var av = 1;
	}
}
if(av){
	document.getElementById('venoksumcontb').style.display='block';
}else{
	
document.getElementById('venoksumcontb').style.display='none';
}



calcc()
zal()

}


function jnjel3(){

for (var i = 1; i <= selectvenokminus2.length; i++) {
	if (document.getElementById('perevozka').children[i].children[0].children[2].id==this.id){
		document.getElementById('perevozka').children[i].style.display="none";
		document.getElementById("perev"+i).style.display='none';
		document.getElementById("sumpere"+i).innerText='0';
	}
}
calcc()
}
zal()

	}














var kanch = 1;


function dobavitblokadejd(){


document.getElementById('odejdsumcont').innerHTML = document.getElementById('odejdsumcont').innerHTML+'<div id="odejd'+kanch+'" class="bloccen" style="display: none;">\
						<span id="odejdsum'+kanch+'"class="nameparam"></span>\
						<span id="sumodejd'+kanch+'" class="summa"></span>\
				</div>'


	var plusodejd = '<div class="select"><div class="select_header select_header2 odejda"><span class="select_curent">Не выбрано</span><div class="select_icon">\
	<img src="img/icon/sel.svg" class="selec_image"></div><a class="minus" id="minus'+kanch+'" ></a>\
</div><div class="select_body" id="odejda'+kanch+'"><div class="select_item" id="0">Не выбрано</div><div class="select_item" id="2450"><img src="img/odezhda/zhen.jpg">Женский</div>\
<div class="select_item" id="5500"><img src="img/odezhda/muzh.jpg">Мужской</div><div class="select_item" id="6000">Саван женский</div><div class="select_item" id="6000">Саван мужской</div>\
									</div></div>'
document.getElementById('odejdcont').innerHTML  = document.getElementById('odejdcont').innerHTML+plusodejd
kanch++	
myfun3()
select()
calcc()
zal()
}

var lentkrg = 1;

function dobavitbloklent(){

document.getElementById('lentsumcont').innerHTML = document.getElementById('lentsumcont').innerHTML+'<div id="lent'+lentkrg+'" class="bloccen" style="display: none;">\
						<span id="lentsum'+lentkrg+'" class="nameparam"></span>\
						<span id="sumlent'+lentkrg+'" class="summa"></span>\
				</div>'


	var pluslent = '<div class="select">\
										<div class="select_header select_header1 odejda">\
											<span class="select_curent">Не выбрано</span>\
											<div class="select_icon"><img src="img/icon/sel.svg" class="selec_image"></div><a class="minus1" id="minuss'+lentkrg+'"></a>\
										</div>\
\
										<div class="select_body" id="lenta'+lentkrg+'">\
											<div class="select_item" id="0">Не выбрано</div>\
											<div class="select_item" id="500"><img src="img/lenta/standart.jpg">Лента на венок (стандартная надпись)</div>\
											<div class="select_item" id="800"><img src="img/lenta/zakaznaya.jpg">Лента на венок заказная (любой текст)</div>\
										</div>\
									</div>'
document.getElementById('lentcont').innerHTML  = document.getElementById('lentcont').innerHTML+pluslent
lentkrg++	
myfun1()
select()
calcc()
zal()
}


var venokkrg=1;

function dobavitvenok(){

document.getElementById('venoksumcont').innerHTML = document.getElementById('venoksumcont').innerHTML+'<div id="venokk'+venokkrg+'" class="bloccen" style="display: none;">\
						<span id="venoksum'+venokkrg+'" class="nameparam"></span>\
						<span id="sumvenok'+venokkrg+'" class="summa"></span>\
				</div>'


	var plusvenok = '<div class="select">\
										<div class="select_header3 select_header  odejda">\
											<span class="select_curent">Не выбрано</span>\
											<div class="select_icon"><img src="img/icon/sel.svg" class="selec_image"></div><a class="minus2" id="minusss'+venokkrg+'"></a>\
										</div>\
\
										<div class="select_body" id="venok'+venokkrg+'">\
											<div class="select_item" id="0">Не выбрано</div>\
											<div class="select_item" id="750"><img src="img/venok/venok1.jpg">Стандарт</div>\
											<div class="select_item" id="1250"><img src="img/venok/venok2.jpg">Эксклюзив</div>\
											<div class="select_item" id="3500"><img src="img/venok/venok3.jpg">Из живых цветов</div>\
										</div>\
									</div>'
document.getElementById('venokcont').innerHTML  = document.getElementById('venokcont').innerHTML+plusvenok
venokkrg++	
myfun2()
select()
zal()
calcc()
}

var perev=1;

function dobavitperevozka(){

document.getElementById('perevozsumcont').innerHTML = document.getElementById('perevozsumcont').innerHTML+'<div id="perev'+perev+'" class="bloccen" style="display: none;">\
						<span id="peresum'+perev+'" class="nameparam"></span>\
						<span id="sumpere'+perev+'" class="summa"></span>\
				</div>'


	var plusperevoz = '<div class="select">\
										<div class="select_header4 select_header odejda">\
											<span class="select_curent">Не выбрано</span>\
											<div class="select_icon"><img src="img/icon/sel.svg" class="selec_image"></div><a class="minus3" id="minussss'+perev+'"></a>\
										</div>\
\
										<div class="select_body" id="perevoz'+perev+'">\
											<div class="select_item" id="0">Не выбрано</div>\
											<div class="select_item" id="6000">Эконом класса (2 места+гроб)</div>\
											<div class="select_item" id="8000">Ford (6 мест+гроб)</div>\
											<div class="select_item" id="12000">Mercedes (16 мест+гроб)</div>\
											<div class="select_item" id="24000">Катафальный лимузин Mercedes</div>\
										</div>\
									</div>'
document.getElementById('perevozka').innerHTML  = document.getElementById('perevozka').innerHTML+plusperevoz
perev++	
zal()
myfun4()
select()
calcc()
}






	select();
	function otktrtsel1(){


		if (document.getElementById('grob').style.display =="block") {
			document.getElementById('grob').style.display="none"
			var cauntin1 = 0;
		}else{
			var cauntin1 = 1;
			document.getElementById('grob').style.display="block";
		}

for (var i = 0; i < document.getElementsByClassName('select').length; i++) {
document.getElementsByClassName('select')[i].children[1].style.display="none"
}

if (cauntin1) {
	document.getElementById('grob').style.display="block";
}
zal()
		calcc()
		

	}
	function otktrtsel2(){


		if (document.getElementById('kompoz').style.display == "block") {
			document.getElementById('kompoz').style.display="none"
			var cauntin2 = 0;
		}else{
			var cauntin2 = 1;
			document.getElementById('kompoz').style.display="block";
		}
		for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
if (cauntin2) {
	document.getElementById('kompoz').style.display="block";
}
zal()

		
		calcc()
		

	}
	function otktrtsel3(){
		if (document.getElementById('vntobivk').style.display == "block") {
			document.getElementById('vntobivk').style.display="none"
			var cauntin3 = 0;
		}else{
			
			document.getElementById('vntobivk').style.display="block";
			var cauntin3 = 1;
		}
		

		for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
if (cauntin3) {
	document.getElementById('vntobivk').style.display="block";
}



zal()

		calcc()
	}
	
	function otktrtsel4(){
		if (document.getElementById('krestik').style.display == "block") {
			document.getElementById('krestik').style.display="none"
			var cauntin4 = 0;
		}else{
			var cauntin4 = 1;
			document.getElementById('krestik').style.display="block";
		}

		for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
if (cauntin4) {
	document.getElementById('krestik').style.display="block";
}

zal()
			
		calcc()
	}
	
		function otktrtsel5(){
		if (document.getElementById('tablich').style.display == "block") {
			document.getElementById('tablich').style.display="none"
			var cauntin5 = 0;
		}else{
			var cauntin5 = 1;
			document.getElementById('tablich').style.display="block";
		}



		for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
if (cauntin5) {
	document.getElementById('tablich').style.display="block";
}

zal()
	
		calcc()
	}

		function otktrtsel6(){
		if (document.getElementById('brig').style.display == "block") {
			document.getElementById('brig').style.display="none"
var cauntin6 = 0;

		}else{
			var cauntin6 = 1;
			document.getElementById('brig').style.display="block";
		}



		for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
if (cauntin6) {
	document.getElementById('brig').style.display="block";
}


zal()
		calcc()
	}










function myfun1(){


 $('.select_header1').click(function(){


 	if (this.parentElement.children[1].style.display == "block") {
 		this.parentElement.children[1].style.display="none"
 		var cauntin7 = 0;
 	}else{
this.parentElement.children[1].style.display="block"
var cauntin7 = 1;
 	}
 	 
 	 for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
if (cauntin7) {
	this.parentElement.children[1].style.display="block";
}
  });
		


zal()
 calcc()
 	}

function myfun2(){


 $('.select_header3').click(function(){


 	if (this.parentElement.children[1].style.display == "block") {
 		this.parentElement.children[1].style.display="none"
 		var cauntin8 = 0;
 	}else{
this.parentElement.children[1].style.display="block"
var cauntin8 = 1;
 	}
 	 	 for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
if (cauntin8) {
	this.parentElement.children[1].style.display="block";
}
  });	
 zal()
 calcc()
 	}
 	function myfun3(){


 $('.select_header2').click(function(){


 	if (this.parentElement.children[1].style.display == "block") {
 		this.parentElement.children[1].style.display="none"
 		var cauntin9 = 0;
 	}else{
this.parentElement.children[1].style.display="block"
var cauntin9 = 1;
 	}
 	  	 for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
if (cauntin9) {
	this.parentElement.children[1].style.display="block";
}
  });	
 zal()
 calcc()
 	}

 	 	function myfun4(){


 $('.select_header4').click(function(){


 	if (this.parentElement.children[1].style.display == "block") {
 		this.parentElement.children[1].style.display="none"
 		var cauntin10 = 0;
 	}else{
this.parentElement.children[1].style.display="block"
var cauntin10 = 1;
 	}
 	 	  	 for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
if (cauntin10) {
	this.parentElement.children[1].style.display="block";
}
  });	
 zal()
 calcc()
 	}


function chek(){
		 	  	 for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
	if (document.getElementById("chek1").checked) {
		document.getElementById("dostav").style.display="flex"
		document.getElementById("dostsum").innerText = document.getElementById("chek1").name
		document.getElementById("sumdost").innerText = document.getElementById("chek1").value
	}else{
		document.getElementById("dostav").style.display="none"
		document.getElementById("sumdost").innerText = '0'
	}
	if (document.getElementById("chek2").checked) {
		document.getElementById("dostav1").style.display="flex"
		document.getElementById("dostsum1").innerText = document.getElementById("chek2").name
		document.getElementById("sumdost1").innerText = document.getElementById("chek2").value
	}else{
		document.getElementById("dostav1").style.display="none"
		document.getElementById("sumdost1").innerText = '0'
	}
	if (document.getElementById("chek3").checked) {
		document.getElementById("dostav2").style.display="flex"
			document.getElementById("dostsum2").innerText = document.getElementById("chek3").name
		document.getElementById("sumdost2").innerText = document.getElementById("chek3").value
	}else{
		document.getElementById("dostav2").style.display="none"
		document.getElementById("sumdost2").innerText = '0'
	}
	zal()
	calcc()
}


function zaxr(){
		 	  	 for (var i = 0; i < document.getElementsByClassName('select').length; i++) {

document.getElementsByClassName('select')[i].children[1].style.display="none"
}
	if (document.getElementById('zaxr1').checked) {
		
		document.getElementById('zaxname').innerText="Захоронения";
		document.getElementById('zaxr').innerText="Захоронение";
		document.getElementById('zaxrr').innerText = document.getElementById('zaxr1').value;
	}else{
		document.getElementById('zaxname').innerText="Кремации";
		document.getElementById('zaxr').innerText="Кремация";
		document.getElementById('zaxrr').innerText=document.getElementById('zaxr2').value;
	}
	zal()
calcc()	
}
zaxr()
myfun1()
myfun2()
myfun3()
myfun4()







function calcc(){
	var sumitt = 0;
var countsum = document.getElementsByClassName('summa').length;


for (var i = 0; i < countsum; i++) {
sumitt = sumitt+Number(document.getElementsByClassName('summa')[i].innerText)
}


if(document.getElementById('skid1').checked){
	var skid12 = document.getElementById('skid1').value
}else{
	var skid12 ='0';
}
if(document.getElementById('skid2').checked){
	var skid13 = document.getElementById('skid2').value
}else{
	var skid13 ='0';
}
var skidki = Number(skid12)+Number(skid13)


if (sumitt>skidki) {
sumitt = sumitt-skidki
}else{
	sumitt = '0';
}

document.getElementById('sumait').innerText = sumitt
document.getElementById('suminp').value = sumitt


lg1()
lg2()
}


function zal(){
	var zayav = document.getElementsByClassName('summa').length;
document.getElementById('zayavkasayta').value=""
for (var i = 0; i < zayav; i++) {
	if (document.getElementsByClassName('summa')[i].innerText=="0") {
	}else{
		document.getElementById('zayavkasayta').value = document.getElementById('zayavkasayta').value+ document.getElementsByClassName('summa')[i].parentElement.children[0].innerText+"-"+document.getElementsByClassName('summa')[i].innerText+" р.<br>"
	}

}
}

function lg1(){
	if (document.getElementById('skid1').checked) {
		document.getElementById('lig1').value="Да"
	}else{
		document.getElementById('lig1').value="Нет"
	}
}
function lg2(){
	if (document.getElementById('skid2').checked) {
		document.getElementById('lig2').value="Да"
	}else{
		document.getElementById('lig2').value="Нет"
	}
}

function disab(){
	if (document.getElementById('cheko').checked) {
		document.getElementById('otpr').disabled=false
		
	}else{
		document.getElementById('otpr').disabled=true
		
	}
	
}
calcc()
$("#myfrm").submit(function (e) { // Устанавливаем событие отправки для формы с id=form
           e.preventDefault();
            var form_data = $(this).serialize(); // Собираем все данные из формы
            $.ajax({
                type: "POST", // Метод отправки
                url: "sent.php", // Путь до php файла отправителя
                data: form_data,
                success: function () {
                    // Код в этом блоке выполняется при успешной отправке сообщения
                    
                    alert("Ваше сообщение отправлено!");
                    document.location.reload();
                }
            });
        });

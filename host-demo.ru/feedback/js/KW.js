// JavaScript Document

var err=0;
$(document).ready(function(){
	$('.sel-checkbox-agreements').click(function(){Agr();});
	$('.see-more-link').click(function(){
		dis=$('.open-close-block').css('display');
		if(dis=='none'){
			$(this).text('Скрыть');
			$('.open-close-block').show();
		}else{
			$(this).text('Узнать больше');
			$('.open-close-block').hide();			
		}
		
	});
	$('select').click(function(){$(this).removeClass('sel_err');});
	$("input[name=tel]").mask("+7 (999) 999-9999");
	$('form[name=form-zapis]').submit(function(){
		$('select').removeClass('sel_err');
		s1=$('select[name=select]');
		s2=$('select[name=select2]');
		err=0;
		if(!s1.val()){s1.addClass('sel_err');err=1}
		if(!s2.val()){s2.addClass('sel_err');err=1}
		//if(err==1)return false;
		$.post('/php/post.php',$(this).serialize(),function(data){
			if(data.status=='error'){
				$.each(data.msg,function(key,val){
					if(key!='select' &&key!='select2'){
						$('input[name='+key+']').val('');
						$('input[name='+key+']').addClass('inp_err');
						$('input[name='+key+']').attr('placeholder',val);
					}
				});
			}
			if(data.status=='ok' && err==0){
				Agr();
				$('form[name=form-zapis]').trigger('reset');
					$('input[name=tel]').attr('placeholder','Телефон');
					$('input[name=email]').attr('placeholder','Email');
					$('input[name=name]').attr('placeholder','Ваше имя');
					$('input').removeClass('inp_err');
				$('#small-modal .modal-close').trigger('click');
				$.fancybox('Спасибо! Мы получили ваш запрос. Наш менеджер свяжется с вами в течение рабочего дня');
				//$('#small-modal .modal-content-box').html('<h1 style="color:green;font-weight:bold;">'+data.msg+'</h1>');
			}
		},'json');
		return false;
	});
});
function Agr(){
	x=$('input[name=agr]').val();
	if(x==1)x=0;
	else x=1;
	$('input[name=agr]').val(x);
	if(x==0){bg=203;$('.feedback').prop('disabled','disabled');}
	else {bg=232;$('.feedback').prop('disabled',false);}
	$('.sel-checkbox-agreements').css('background','url(img/sprite.png) -'+bg+'px -248px no-repeat');
}
$(function(){
    $('#yujin').fullpage({
        // sectionsColor : ['#aaa','#bbb', '#ccc', '#ddd', '#eee'],
        // 섹션 각자 컬러 바로 입혀주기
        anchors : ['title', 'pr', 'abme', 'long-form', 'short-form'],
        // 누르면 바~로 이동하기
        navigation : true,
        // 똥똥똥
        navigationPosition : 'left',
        // 똥똥똥 위치
        // navigationTooltips : ['메뉴1', '메뉴2', '메뉴3', '메뉴4', '메뉴5', '푸터'], 
        // 똥똥똥 메뉴
        keyboardScrolling : true,
        // 방향키로 스크롤 하지 않겟다
        responsiveWidth : 1024,
        // 0~1024까지 일반적인 스크롤
        verticalCentered:false
        // afterLoad : function(anchorlinks, index){
        //     console.log(index)
        //     if(index == 6){
        //         alert('Thank U')
        //     }
        //     // == : 같다
        //     // = : 할당
        // } 

    })
})

// $(function(){

// })
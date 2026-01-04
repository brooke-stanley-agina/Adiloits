$(document).ready(function(){
    $("#ask-input").hide();
    $("#answer-input").hide();
    $("#improve-input").hide();

    $("#ask-btn").click(function(){
        $("#ask-input").show();
        $("#answer-input").hide();
        $("#improve-input").hide();
    });

    $("#answer-btn").click(function(){
        $("#ask-input").hide();
        $("#answer-input").show();
        $("#improve-input").hide();
    });

    $("#improve-btn").click(function(){
        $("#ask-input").hide();
        $("#answer-input").hide();
        $("#improve-input").show();
    });
});

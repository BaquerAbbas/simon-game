

var userClickedPattern = [];
var gamePattern = [];
var buttonColors = ["red", "blue", "green", "yellow"];
var level = 0;
var gameStarted = false;
function playSound(name) {
    new Audio("./sounds/" + name + ".mp3").play();
}

function animatePress(currentColour) {
    $("#" + currentColour).addClass("pressed");
    setTimeout(function () { $("#" + currentColour).removeClass("pressed") }, 200);
}

function handleClick() {
    var userChosenColor = $(this).attr("id");
    animatePress(userChosenColor);
    playSound(userChosenColor);
    userClickedPattern.push(userChosenColor);
    gameCheck();
}

function startGame() {
    
    if (gameStarted == false) {
        setTimeout(nextSequence, 1000);
        gameStarted = true;
    }
}

function gameCheck() {
    var latest = userClickedPattern.length - 1;
    if (userClickedPattern[latest] === gamePattern[latest]) {
        if (gamePattern.length == userClickedPattern.length) {
            userClickedPattern = [];
            
            setTimeout(nextSequence, 1000);
            
        }
    }
    else {
        $("h1").text("Game over! Press any key to restart the game");
        new Audio("./sounds/wrong.mp3").play();
        $("body").addClass("game-over");
        setTimeout(function() {
            $("body").removeClass("game-over");
        }, 2000)
        level = 0;
        gameStarted = false;
        userClickedPattern = [];
        gamePattern = [];
    }

}
function nextSequence() {
    level++;
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);
    animatePress(randomChosenColor);
    playSound(randomChosenColor);
    $("h1").text("Level " + level);

}


$(".btn").click(handleClick);

$(document).keypress(startGame);
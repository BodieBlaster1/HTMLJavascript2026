
var c = document.querySelector(`canvas`)
var ctx = c.getContext(`2d`)
var fps = 1000/60
var timer = setInterval(main, fps)

function main()
{
    ctx.clearRect(0,0,c.width,c.height); 
    state()
}

//setup
var state;
var button = new GameObject();
var avatar = new GameObject();
var wall = new GameObject();
var level = new GameObject();
var sword = new GameObject();
var bad = new GameObject();
//var wall = [];
var enemies = [];

var bullets = [];

var numOfBullets = 20;



function init()
{
    state = menu

    avatar.color = `green`;

    level.x = 0; 
    level.y = 0;

    enemies[0]=new GameObject();
    enemies[0].h = 40;
    enemies[0].w = 40;
    enemies[0].color = `red`
    enemies[0].x = 50
    enemies[0].y = 50
    enemies[0].orbit = {ox:50,oy:50}
    enemies[0].world = level

    enemies[1]=new GameObject();
    enemies[1].h = 40;
    enemies[1].w = 40;
    enemies[1].color = `red`
    enemies[1].x = 50
    enemies[1].y = 450
    enemies[1].orbit = {ox:50,oy:450}
    enemies[1].world = level

    enemies[2]=new GameObject();
    enemies[2].h = 40;
    enemies[2].w = 40;
    enemies[2].color = `red`
    enemies[2].x = 750
    enemies[2].y = 450
    enemies[2].orbit = {ox:750,oy:450}
    enemies[2].world = level

    enemies[3]=new GameObject();
    enemies[3].h = 40;
    enemies[3].w = 40;
    enemies[3].color = `red`
    enemies[3].x = 750
    enemies[3].y = 50
    enemies[3].orbit = {ox:750,oy:50}
    enemies[3].world = level

    // wall[0]=new GameObject();
    // wall[0].h = 20;
    // wall[0].w = 500;
    // wall[0].color = `purple`
    // wall[0].x = c.width/2;
    // wall[0].y = 100
    // wall[0].world = level

    // wall[1]=new GameObject();
    // wall[1].h = 400;
    // wall[1].w = 24;
    // wall[1].color = `purple`
    // wall[1].x = 700;
    // wall[1].y = c.height/2
    // wall[1].world = level

    // wall[2]=new GameObject();
    // wall[2].h = 400;
    // wall[2].w = 24;
    // wall[2].color = `purple`
    // wall[2].x = 200;
    // wall[2].y = c.height/2
    // wall[2].world = level

    // wall[3]=new GameObject();
    // wall[3].w = 400;
    // wall[3].h = 24;
    // wall[3].color = `purple`
    // wall[3].x = c.width/2
    // wall[3].y = c.height-100
    // wall[3].world = level

    sword.color = `#000000`;
    for(var i = 0; i<numOfBullets;i++){
    bullets[i] = new GameObject();
    bullets[i].w = 15;
    bullets[i].h = 15;
    bullets[i].x = 15000;

    bullets[i].color = 'black';
    bullets[i].spawned = false;
    bullets[i].world = level;

}
}

init();

/*---------------Game Screens (states)----------------*/
function menu()
{
    if(clicked(button))
    {
        init();
        state = game;
        setTimeout(spawnBullet, 2000);
    }
    button.render()
}

function win()
{

}
function lose()
{

}

function game()
{
    
    sword.x = 10000;
    if(a == true)
    {
        avatar.vx += -1;
    }
    if(d == true)
    {
        avatar.vx += 1;
    }
    if(w == true)
    {
        avatar.vy += -1;
    }
    if(s == true)
    {
        avatar.vy += 1;
    }
    if(up == true)
    {
        sword.x = avatar.top().x;
        sword.y = avatar.top().y;
        sword.w = 12;
        sword.h = 100;
    }
    if(down == true)
    {
        sword.x = avatar.bottom().x;
        sword.y = avatar.bottom().y;
        sword.w = 12;
        sword.h = 100;
    }
    if(left == true)
    {
        sword.x = avatar.left().x;
        sword.y = avatar.left().y;
        sword.h = 12;
        sword.w = 100;
    }
    if(right == true)
    {
        sword.x = avatar.right().x;
        sword.y = avatar.right().y;
        sword.h = 12;
        sword.w = 100;
    }
    avatar.vx *= .85;
    avatar.vy *= .85;
    avatar.move();

    //used to move the level. 
    var offset = {x:avatar.vx, y:avatar.vy}

    for(let i=0; i<wall.length; i++)
    {
        while(wall[i].isOverPoint(avatar.bottom()))
        {
            avatar.vy = 0;
            avatar.y--;
            offset.y--;
        }
        while(wall[i].isOverPoint(avatar.top()))
        {
            avatar.vy = 0;
            avatar.y++;
            offset.y++;
        }
        while(wall[i].isOverPoint(avatar.left()))
        {
            avatar.vx = 0;
            avatar.x++;
            offset.x++;
        }
        while(wall[i].isOverPoint(avatar.right()))
        {
            avatar.vx = 0;
            avatar.x--;
            offset.x--;
        }
      
    }
    
   

    /*-------Level movement threshold----*/
    //if(avatar.x > 500 || avatar.x < 300)
    {
        //Level movement code
        level.x -= offset.x;
        avatar.x -= offset.x;
        level.y -= offset.y;
        avatar.y -= offset.y;
    }

    /*----- Camera Code -----------
        var dx = c.width/2 - avatar.x
        var dy = c.height/2 - avatar.y
        
        level.x += dx*.05; 
        avatar.x += dx*.05; 
        level.y += dy*.15; 
        avatar.y += dy*.15; 
    ----------------------------*/
    
//    for(let i=0;i<wall.length; i++)
//    {
//     wall[i].render();
//    }

   for(let i=0;i<enemies.length; i++)
   {
        enemies[i].orbitMove();
        enemies[i].render();
   }

   for(let i = 0; i < bullets.length; i++){
        bullets[i].move();
        bullets[i].render();
        if(bullets[i].overlaps(avatar)){
           
            clearTimeout(spawnBullet);
             state=menu
        }
   }

    sword.render();
    avatar.render();
    
}



function spawnBullet(){
    console.log("bullet")
    for(let i = 0; i<bullets.length; i++){
        //console.log(bullets[i]);
        if(bullets[i].spawned == false){
            var enemy = Math.round(rand(0,3));
            console.log(enemy);
            bullets[i].x = enemies[enemy].x;
            bullets[i].y = enemies[enemy].y;
            var dx = avatar.x - bullets[i].x;
            var dy = avatar.y - bullets[i].y;
            var angle = Math.atan2(dy,dx);

            bullets[i].vx = Math.cos(angle) * 5;
            bullets[i].vy = Math.sin(angle) * 5;
            bullets[i].spawned = true;
            
            setTimeout(spawnBullet, 2000);
            break;
        }
    }
    
}




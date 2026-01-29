const ranNum1 = Math. floor (Math.random() * 6 ) + 1
const ranNum2 = Math. floor (Math.random() * 6 ) + 1

const player1 = 'images/dice' + ranNum1 + '.png'
const player2 = 'images/dice' + ranNum2 + '.png'




document.querySelector('.img1').setAttribute('src', player1)
document.querySelector('.img2').setAttribute('src', player2)

if(ranNum1 > ranNum2){
    document.querySelector('h1').textContent = 'Player 1 wins'
}else if(ranNum2 > ranNum1){
    document.querySelector('h1').textContent = 'Player 2 wins'
}else{
        document.querySelector('h1').textContent = 'draw'
}
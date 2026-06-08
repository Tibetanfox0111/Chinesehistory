// コンピュータ（敵国）の管理用配列
let computerPlayers = [];

/**
 * プレイヤーが選ばなかった残りの国を敵国として初期化する関数
 */
function initComputerPlayers(playerCountryKey) {
    computerPlayers = []; 

    for (let key in countries) {
        if (key !== playerCountryKey) {
            computerPlayers.push({
                key: key,
                name: countries[key].name,
                population: countries[key].population,
                money: countries[key].money, 
                troops: countries[key].troops, 
                discontent: countries[key].discontent, 
                food: countries[key].food, 
                rice: countries[key].rice,       
                maxRice: countries[key].maxRice, 
                isAlive: true 
            });
        }
    }
    console.log("敵国（コンピュータ）が設定されました：", computerPlayers);
}

/**
 * コンピュータのターンごとの行動思考ルーチン
 */
function computerTurn() {
    computerPlayers.forEach(cp => {
        if (!cp.isAlive) return;

        let action = Math.random();
        if (action > 0.5) {
            if (cp.rice < cp.maxRice) {
                cp.rice = Math.min(cp.rice + 10, cp.maxRice);
            }
            cp.food += 5;
        } else {
            cp.troops += 2;
        }
    });
    console.log("敵国が行動を終了しました。");
}
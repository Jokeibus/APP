function dividirtimes (jogadores){
    let timeA = [];
    let timeB = [];

    jogadores.array.forEach((j,i)=> { 
        i % 2 === 0 ? timeA.push(j) : timeB.push (j); 
        
    });

    return {timeA,timeB};


}
const dominoesHard = [[1, 2],[1, 1],[4, 1],[3, 3],[6, 1],[5,5],[2,4]]
const dominoes = dominoesHard

export function countDoubleNumbers(dominoes:number[][]){
    let count = 0
    for (let i of dominoes){
        i[0] == i[1] && count++;
    }
    return count
}

export function flipCards(dominoes:number[][]){
    return [...dominoes].map(domino=>[domino[1],domino[0]])
}

export function removeDuplicate(dominoes:number[][]){
    return [...dominoes].filter((domino)=>domino[0]!=domino[1])
}

export function sortDesc(dominoes:number[][]){
    return [...dominoes].sort(
        (a,b)=>
            (b[1]+b[0]+(0.01*(Math.min(...b))))-(a[0]+a[1]+(0.01*(Math.min(...a))))
    )
}

export function sortAsc(dominoes:number[][]){
    return [...dominoes].sort(
        (a,b)=>
            (a[1]+a[0]+(0.01*(Math.min(...a))))-(b[0]+b[1]+(0.01*(Math.min(...b))))
    )
}

export function removeBySum(dominoes:number[][],sum:number){
    return [...dominoes].filter((domino)=>(domino[0]+domino[1])!=sum)
}
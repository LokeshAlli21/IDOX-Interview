// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler

console.log("Start small. Ship something.");
let arr = [10,20,7,5,9,30]
function merge(arr, l, m, r){
    let temp = []
    let i = l
    let j = m + 1
    while(i <= m && j <= r){
        if(arr[i] > arr[j]){
            temp.push(arr[i])
            i++
        } else {
            temp.push(arr[j])
            j++
        }
    }
    while(i <= m){
        temp.push(arr[i])
        i++
    }
    while(j <= r){
        temp.push(arr[j])
        j++
    }
    for(k = 0; k < temp.length; k++){
        arr[k + l] = temp[k]
    }
}
function mergeSort(arr, start, end){
    if(start >= end){
        return arr
    }
    let mid = Math.floor((start + end) / 2)
    let left = mergeSort(arr, start, mid)
    let right = mergeSort(arr, mid + 1, end)
    merge(arr, start, mid, end)
}
mergeSort(arr, 0, arr.length - 1)
console.log(arr)
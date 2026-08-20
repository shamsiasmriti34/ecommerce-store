export function getLocalStorage(itemTitle){
    return  JSON.parse(localStorage.getItem(itemTitle)) || []
}
export function setLocalStorage(itemTitle, item){
    const data=JSON.stringify(item)
   localStorage.setItem(itemTitle,data);

}
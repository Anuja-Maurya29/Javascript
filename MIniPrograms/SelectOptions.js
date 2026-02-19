function selectFunction(selectOptions){
    let countOptions=0;
    for(let i=0;i<selectOptions.options.length-1;i++)
    {
        if(selectOptions.options[i].selected){
        countOptions++;
        }
    }
return countOptions;
}
const btn = Document.getElementBYId("btn");
btn.addEventListner("click",()=>{
    const musicTypes=Document.selectForm.singers;
    console.log(`Total selected options are:${selectFunction(musicTypes)}`);
})
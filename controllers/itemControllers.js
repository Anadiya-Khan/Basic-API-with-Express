import items from "../data/items.js";

export const getAllitems = (req,res) =>{
       res.json({success : true , data : items})
}

export const getItemByID  = (req,res) =>{
    const id =  Number(req.params.id) // req.params.id is the :id value from the URL and is always a string (e.g. "2").
    const item = items.find(i => i.id === id)  // becuz req.params.id is always in string thats why converting into number 
    if(!item){
        return res.status(404).json({success:false,message : "Item not found"}) // common api convention
    }
    return res.json({success:true,data:item}) //why data is use here
}

export const createItem = (req,res) =>{
    const {name,price} = req.body
    if(!name || price == null){
    return res.json({success:false,message:"Missing details"})
    }
    const id = items.length ? Math.max(...items.map(i => i.id)) + 1 : 1 // doubt
    const newItem = {id,name,price}
    items.push(newItem)
    return res.json({success:true,data:newItem})
}
//{put update all the objects  paths specific parts of the object }
//behaving like patch only but put is happening 
export const updateItem = (req,res) =>{
    const id = Number(req.params.id) // get id from the url 
    const item = items.find(i=> i.id === id) // find item by id 
    if(!item){
        return res.json({success : false,message:"Missing details"})
    }
    const {name,price} = req.body
    if(name){
        item.name = name
    }
    if(price !== undefined){
        item.price = price
    }
    return res.json({success : true,data:item})
}

export const deleteItem = (req,res) =>{
    const id = Number (req.params.id)
    const item = items.find(i=> i.id  === id)
    if(!item){
        return res.json({success: false,message:"Item not found "})
    }
    const remainingItems = items.filter(i=>i.id !== id)
    items.length = 0
    items.push(...remainingItems);
    res.json({success:true,message:"Item deleted successfully",data:item})
}
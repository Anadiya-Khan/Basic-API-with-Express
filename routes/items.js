import express from "express"
import {createItem,
        deleteItem,
        getAllitems,
        getItemByID, 
        updateItem } from "../controllers/itemControllers.js";
const router = express.Router()

router.get("/items",getAllitems)
router.get("/items/:id",getItemByID)
router.post("/items",createItem)
router.get("/items", (req, res) => {
  res.json({ success: true, data: items });
}); // will add in the browser 

router.put("/items/:id",updateItem)
router.delete("/items/:id",deleteItem)
export default router
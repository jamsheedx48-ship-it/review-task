import { createSlice } from "@reduxjs/toolkit";

const todoSlice=createSlice({
    name:"todo",
    initialState:[],
    reducers:{
        addTask(state,action){
           state.push({
             id:Date.now(),
             text:action.payload
           })
        }
        
    }
})

export const {addTask}=todoSlice.actions;
export default todoSlice.reducer;
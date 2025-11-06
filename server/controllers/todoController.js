import Todo from "../models/TodoSchema.js";

export const createTodo = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || text.trim() === "") {
            return res.status(400).json({ msg: "Provide a correct todo" });
        }

        const todo = await Todo.create({
            text,
            userId: req.user.id,
        });

        res.status(201).json({
            success: true,
            msg: "Todo created successfully",
            todo,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Server error while creating todo" });
    }
};

export const getAllTodo = async(req,res)=>{
    try {
        const todos = await Todo.find({userId: req.user.id});
        res.status(200).json(todos);    
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}


export const toggleTodo = async(req,res)=>{
    try{
            const todo = await Todo.findById(req.params.id);
            if(!todo) return res.status(400).json({msg : "Todo not found"})


                todo.isCompleted = !todo.isCompleted
                await todo.save()
                res.status(200).json({msg: "Todo updated Succesfully", todo})
    }
    catch(err){
        res.status(500).json({ msg: err.message });
    }
}

export const updateTodo = async(req,res)=>{
    try {
        const todo = await Todo.findById(req.params.id);
        if(!todo) return res.status(400).json({msg: "Todo not found"})

        todo.text = req.body.text;
        await todo.save();
        res.status(200).json({msg: "Todo updated successfully", todo});
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}

export const deleteTodo =async (req,res)=>{


    try {
        const todo = await Todo.findById(req.params.id);
        if(!todo) return res.status(400).json({msg: "Todo not found"})

        await todo.deleteOne();
        res.status(200).json({msg: "Todo deleted successfully"});
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}
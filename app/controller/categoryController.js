
const categoryModel = require('../model/categoryModel'); 


class categoryController{
async addCategory(req, res) {
    try {
        const { name, description } = req.body;

       
        if (!name) {
            return res.status(400).json({ 
                message: "Category name is required" 
            });
        }
        const existingCategory = await categoryModel.findOne({ name: name.trim() });

        if (existingCategory) {
            return res.status(400).json({ 
                message: "A category with this name already exists" 
            });
        }

        
        const newCategory = new categoryModel({
            name: name.trim(),
            description: description || ""
        });

        const savedCategory = await newCategory.save();

        res.status(201).json({
            message: "Category created successfully",
            category: savedCategory
        });

    } catch (error) {
        console.error("Add Category Error:", error);
        res.status(500).json({ 
            message: "Server error while creating category" 
        });
    }
}

 async getCategorySummary   (req, res) {
    try {
        const summary = await categoryModel.aggregate([
            {
               
                $lookup: {
                    from: 'posts',            
                    localField: '_id',       
                    foreignField: 'category', 
                    as: 'categoryPosts'       
                }
            },
            {
               
                $project: {
                    name: 1,
                    description: 1,
                    totalPosts: { $size: '$categoryPosts' }, 
                    posts: '$categoryPosts'                  
                }
            },
            {
               
                $sort: { totalPosts: -1 }
            }
        ]);

        res.status(200).json({
            success: true,
            data: summary
        });

    } catch (error) {
        console.error("Aggregation Error:", error);
        res.status(500).json({ 
            message: "Server error while fetching category summary" 
        });
    }
}




}

module.exports =new categoryController();

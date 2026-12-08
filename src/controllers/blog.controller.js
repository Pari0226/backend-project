import Blog from '../model/blog.model.js'
import upload from "../middleware/blog.middleware.js"


//----------------------GET----------------
export async function get(req, res) {
    try {
        let blog_display = await Blog.find().sort({ createdAt: -1 })

        return res.status(200).json({
            status: true,
            data: blog_display
        })
    } catch (err) {
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
            error: err.message
        })
    }
}


//----------------POST-------------------

export async function store(req,res){
    try{
        const {title, body,author,slug} = req.body

        let image = req.file ? req.file.filename : null
        let Blog_data = await Blog.create({
            title,
            author,
            body,
            slug,
            image
        }) 
        return res.status(201).json({
            "status":true,
            "message":"Blog Created !",
            "data": Blog_data
        })
    }

    catch(err){
        return res.status(500).json({
            "status": false,
            "message":"Something went wrong",
            "error":err?.message
        })
    }
}

//------------DELETE---------------------

export async function destroy(req,res){

    try{

        const BlogID =  req.params.id

        let BlogExist = await Blog.findByIdAndDelete(BlogID)
        if(!BlogExist) return res.status(404).json({'status':false, 'message':'blog not found!'})

        return res.status(203).json({
            status: true,
            message: 'Blog deleted successfully !'
        })
    }
    catch(err){
        return res.status(500).json({
            'status':false,
            'message': 'Something went wrong'
        })
    }
}



//-----------PUT(UPDATE)----------

export async function update(req,res){
    try {

        let BlogID = req.params.id

        let { title, body, author,slug } = req.body
        let payload = {
            title,
            author,
            body,
            slug
        }

        if(req.file){
            payload.image  = req.file.filename
        }

        let blog_update = await Blog.findByIdAndUpdate(
            BlogID,
            payload,
            {
                returnDocument: 'after',
                runValidators: true
            })

        if (!blog_update) {
            return res.status(404).json({
                status: false,
                message: 'Blog not found !'
            })
        }


        return res.status(200).json({
            status: true,
            message: 'Blog Updated !',
            data: blog_update
        })

    } catch (err) {
        return res.status(500).json({
            status: false,
            message: err.message
        })
    }
}



export async function detail(req,res){
    try{
        let slug = req.params.slug

        let BlogExist = await Blog.findOne({slug:slug})
        if(!BlogExist) return res.status(404).json({"status":false,message:"blog not found"})
        
            return res.status(203).json({
            "status":true,
            "message":"blog found successfully!",
            "data":BlogExist
        })
        }catch(err){
        console.log(err)
        return res.status(500).json({
            "status":false,
            "message":"something went wrong",
        })
    }
}



const {z}=require('zod')
 const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 chars"),
});


module.exports=registerSchema